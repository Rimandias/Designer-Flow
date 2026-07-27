import { useAppActions, useAppState } from '../state/AppStateContext';
import { statusInfo } from '../state/statusInfo';
import { STAGE_CATALOG } from '../data/stageCatalog';
import { AddItemDialog } from './AddItemDialog';

export function ProjectMap() {
  const state = useAppState();
  const { openStage, addStage } = useAppActions();

  const discoveryStage = state.stages.find(s => s.id === 'discovery');
  const frameworkTags = discoveryStage?.activities.filter(a => a.section === 'discovery').map(a => a.label) ?? [];
  const availableStages = STAGE_CATALOG.filter(cs => !state.stages.some(s => s.id === cs.id));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ font: '700 28px var(--font-heading)', margin: 0 }}>Mapa do projeto</h1>
          <p style={{ opacity: 0.6, margin: '6px 0 0', fontSize: 13 }}>Clique em qualquer etapa para aplicar o framework — nada aqui é só status</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {frameworkTags.map(name => <span key={name} className="tag tag-outline">{name}</span>)}
          <AddItemDialog
            buttonLabel="+ Adicionar etapa"
            title="Adicionar etapa ao projeto"
            options={availableStages.map(cs => ({ id: cs.id, label: cs.name }))}
            onSelect={addStage}
          />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {state.stages.map((st, i) => {
          const info = statusInfo(st.status);
          const toolsSummary = st.tools.length
            ? st.tools.map(t => t.name).join(' + ')
            : st.activities.length
              ? `${st.activities.length} ${st.activities.length === 1 ? 'item selecionado' : 'itens selecionados'}`
              : 'Nenhum item selecionado ainda';
          return (
            <div
              key={st.id}
              className="card elev-md"
              style={{ cursor: 'pointer', border: `2px solid ${info.border}` }}
              onClick={() => openStage(st.id)}
            >
              <div className="card-kicker">{i + 1}</div>
              <div className="card-title" style={{ fontSize: 15 }}>{st.name}</div>
              <div style={{ margin: '8px 0' }}><span className={info.cls}>{info.label}</span></div>
              <p className="card-body" style={{ fontSize: 12 }}>{toolsSummary}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
