import { useState } from 'react';
import { useAppActions, useAppState } from '../state/AppStateContext';
import { statusInfo } from '../state/statusInfo';

export function StageWorkspace() {
  const state = useAppState();
  const { goMap, selectActivity, toggleActivity, toggleTool, goFormBuilder, goFormResults } = useAppActions();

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
  const progressPct = Math.round((doneCount / stage.activities.length) * 100);
  const isFormActivity = !!selected.isForm;

  const visibleActivities = stage.sections
    ? stage.activities.filter(a => a.section === activeSection)
    : stage.activities;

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
        </div>
        <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ font: '700 18px var(--font-heading)', margin: 0 }}>{selected.label}</h2>
          <p style={{ fontSize: 13, opacity: 0.7, margin: 0 }}>{selected.desc}</p>
          <button type="button" className="btn btn-primary" style={{ width: 'fit-content' }} onClick={() => toggleActivity(stage.id, selected.id)}>
            {selected.done ? 'Reabrir atividade' : 'Marcar como concluída'}
          </button>
          {isFormActivity && (
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={goFormBuilder}>Criar / editar formulário</button>
              <button type="button" className="btn btn-secondary" onClick={goFormResults}>Ver resultados</button>
            </div>
          )}
          <div style={{ height: 6, background: 'var(--color-neutral-300)', marginTop: 8, borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--color-accent)', width: `${progressPct}%`, borderRadius: 999 }} />
          </div>
          <span style={{ fontSize: 12, opacity: 0.55 }}>{doneCount} de {stage.activities.length} atividades concluídas</span>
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
        </div>
      </div>
    </div>
  );
}
