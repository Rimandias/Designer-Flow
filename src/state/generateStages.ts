import { STAGE_CATALOG, type CatalogStage } from '../data/stageCatalog';
import type { Activity, Stage } from './types';

export function catalogStagesUpTo(targetStageId: string): CatalogStage[] {
  const idx = STAGE_CATALOG.findIndex(s => s.id === targetStageId);
  const cut = idx === -1 ? STAGE_CATALOG.length : idx + 1;
  return STAGE_CATALOG.slice(0, cut);
}

export function pickableCatalogStages(targetStageId: string): CatalogStage[] {
  return catalogStagesUpTo(targetStageId).filter(s => s.sections || s.items);
}

export function buildActivitiesForStage(stage: CatalogStage, selections: Record<string, string[]>): Activity[] {
  if (stage.sections) {
    const selected = new Set(selections[stage.id] ?? []);
    return stage.sections.flatMap(sec =>
      sec.items
        .filter(it => selected.has(it.id))
        .map((it): Activity => ({ id: it.id, label: it.label, done: false, desc: it.desc, section: sec.id, kind: it.kind }))
    );
  }
  if (stage.items) {
    const selected = new Set(selections[stage.id] ?? []);
    return stage.items
      .filter(it => selected.has(it.id))
      .map((it): Activity => ({ id: it.id, label: it.label, done: false, desc: it.desc }));
  }
  return (stage.legacyActivities ?? []).map((a): Activity => ({ id: a.id, label: a.label, done: false, desc: a.desc }));
}

export function buildStage(catalogStage: CatalogStage, selections: Record<string, string[]>, status: Stage['status']): Stage {
  return {
    id: catalogStage.id,
    name: catalogStage.name,
    status,
    tools: catalogStage.tools,
    activities: buildActivitiesForStage(catalogStage, selections),
    sections: catalogStage.sections?.map(sec => ({ id: sec.id, label: sec.label })),
    collaborators: [],
  };
}

export function generateStages(targetStageId: string, selections: Record<string, string[]>): Stage[] {
  return catalogStagesUpTo(targetStageId).map((cs, i) => buildStage(cs, selections, i === 0 ? 'active' : 'todo'));
}
