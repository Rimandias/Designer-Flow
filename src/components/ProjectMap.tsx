import { useAppActions, useAppState } from '../state/AppStateContext';
import { statusInfo } from '../state/statusInfo';

export function ProjectMap() {
  const state = useAppState();
  const { openStage } = useAppActions();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ font: '700 28px var(--font-heading)', margin: 0 }}>Mapa do projeto</h1>
          <p style={{ opacity: 0.6, margin: '6px 0 0', fontSize: 13 }}>Clique em qualquer etapa para aplicar o framework — nada aqui é só status</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="tag tag-outline">Design Thinking</span>
          <span className="tag tag-outline">Double Diamond</span>
          <button type="button" className="btn btn-ghost">+ Adicionar etapa</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {state.stages.map((st, i) => {
          const info = statusInfo(st.status);
          const toolsSummary = st.tools.map(t => t.name).join(' + ');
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
