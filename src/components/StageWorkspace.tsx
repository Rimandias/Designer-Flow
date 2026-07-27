import { useState } from 'react';
import { useAppActions, useAppState } from '../state/AppStateContext';
import { statusInfo } from '../state/statusInfo';
import { ActivityWidget } from './activities/ActivityWidget';
import { AddItemDialog } from './AddItemDialog';
import { StageCollaborators } from './StageCollaborators';
import { findCatalogStage } from '../data/stageCatalog';

export function StageWorkspace() {
  const state = useAppState();
  const { goMap, selectActivity, toggleActivity, toggleTool, addActivityFromCatalog } = useAppActions();

  const stage = state.stages.find(st => st.id === state.activeStageId);
  const [activeSection, setActiveSection] = useState<string | undefined>(() => {
    const selected = stage?.activities.find(a => a.id === state.selectedActivityId[stage.id]);
    return selected?.section ?? stage?.sections?.[0]?.id;
  });
  if (!stage) return null;

  const info = statusInfo(stage.status);
  const selId = state.selectedActivityId[stage.id];
  const selected = stage.activities.find(a => a.id === selId) || stage.activities[0];
  const doneCount = stage.activities.filter(a => a.done).length;
  const progressPct = stage.activities.length ? Math.round((doneCount / stage.activities.length) * 100) : 0;

  const visibleActivities = stage.sections
    ? stage.activities.filter(a => a.section === activeSection)
    : stage.activities;

  const catalogStage = findCatalogStage(stage.id);
  const existingActivityIds = new Set(stage.activities.map(a => a.id));
  const addableItems = catalogStage?.sections
    ? (catalogStage.sections.find(sec => sec.id === activeSection)?.items ?? []).filter(it => !existingActivityIds.has(it.id))
    : (catalogStage?.items ?? []).filter(it => !existingActivityIds.has(it.id));

  function handleSectionChange(sectionId: string) {
    setActiveSection(sectionId);
    const first = stage!.activities.find(a => a.section === sectionId && !a.done)
      || stage!.activities.find(a => a.section === sectionId);
    if (first) selectActivity(stage!.id, first.id);
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button type="button" className="btn btn-ghost" onClick={goMap}>← Mapa</button>
        <h1 style={{ font: '700 24px var(--font-heading)', margin: 0 }}>{stage.name}</h1>
        <span className={info.cls}>{info.label}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 300px', border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div style={{ padding: 22, borderRight: '1px solid var(--color-divider)', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="card-kicker">Atividades</div>
          {stage.sections && (
            <div className="seg" role="radiogroup" aria-label="Área" style={{ marginBottom: 4, alignSelf: 'flex-start' }}>
              {stage.sections.map(sec => (
                <label key={sec.id} className="seg-opt">
                  <input
                    type="radio"
                    name="stage-section"
                    checked={activeSection === sec.id}
                    onChange={() => handleSectionChange(sec.id)}
                  />
                  {sec.label}
                </label>
              ))}
            </div>
          )}
          {visibleActivities.map(act => (
            <div
              key={act.id}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 8, cursor: 'pointer', background: act.id === selId ? 'var(--color-neutral-200)' : 'transparent', borderRadius: 'var(--radius-sm)' }}
              onClick={() => selectActivity(stage.id, act.id)}
            >
              <input
                type="checkbox"
                checked={act.done}
                onChange={() => toggleActivity(stage.id, act.id)}
                onClick={e => e.stopPropagation()}
              />
              <span style={{ fontSize: 13, textDecoration: act.done ? 'line-through' : 'none' }}>{act.label}</span>
            </div>
          ))}
          <AddItemDialog
            buttonLabel="+ Adicionar framework/ferramenta"
            title="Adicionar à etapa"
            options={addableItems.map(it => ({ id: it.id, label: it.label }))}
            onSelect={itemId => addActivityFromCatalog(stage.id, itemId)}
          />
        </div>
        <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {selected ? (
            <>
              <h2 style={{ font: '700 18px var(--font-heading)', margin: 0 }}>{selected.label}</h2>
              <p style={{ fontSize: 13, opacity: 0.7, margin: 0 }}>{selected.desc}</p>
              {selected.kind && <ActivityWidget activity={selected} />}
              <button type="button" className="btn btn-primary" style={{ width: 'fit-content' }} onClick={() => toggleActivity(stage.id, selected.id)}>
                {selected.done ? 'Reabrir atividade' : 'Marcar como concluída'}
              </button>
              <div style={{ height: 6, background: 'var(--color-neutral-300)', marginTop: 8, borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'var(--color-accent)', width: `${progressPct}%`, borderRadius: 999 }} />
              </div>
              <span style={{ fontSize: 12, opacity: 0.55 }}>{doneCount} de {stage.activities.length} atividades concluídas</span>
            </>
          ) : (
            <p style={{ fontSize: 13, opacity: 0.6, margin: 0 }}>Nenhum framework ou ferramenta adicionado ainda. Use "+ Adicionar framework/ferramenta" para começar.</p>
          )}
        </div>
        <div style={{ padding: 22, borderLeft: '1px solid var(--color-divider)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card-kicker">Ferramentas</div>
          {stage.tools.map(tool => (
            <div key={tool.name} className="card elev-sm">
              <div className="card-title" style={{ fontSize: 13 }}>{tool.name}</div>
              {tool.connected ? (
                <div style={{ border: '2px dashed var(--color-divider)', borderRadius: 'var(--radius-md)', background: 'var(--color-neutral-100)', padding: 14, fontSize: 12, opacity: 0.6, textAlign: 'center', marginTop: 8 }}>
                  preview de dados sincronizados
                </div>
              ) : (
                <button type="button" className="btn btn-secondary btn-block" style={{ marginTop: 8 }} onClick={() => toggleTool(stage.id, tool.name)}>
                  Conectar
                </button>
              )}
            </div>
          ))}
          <hr className="hr" style={{ margin: '4px 0' }} />
          <StageCollaborators stageId={stage.id} collaborators={stage.collaborators} />
        </div>
      </div>
    </div>
  );
}
