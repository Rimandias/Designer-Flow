import { useAppActions, useAppState } from '../state/AppStateContext';

const easeRows = [
  { label: 'Muito fácil', pct: 8 },
  { label: 'Fácil', pct: 26 },
  { label: 'Difícil', pct: 45 },
  { label: 'Muito difícil', pct: 21 },
];

const frequencyRows = [
  { label: 'Diariamente', pct: 34 },
  { label: '2-3x por semana', pct: 40 },
  { label: 'Raramente', pct: 26 },
];

function BarRow({ label, pct }: { label: string; pct: number }) {
  return (
    <>
      <div style={{ fontSize: 12 }}>{label} <span style={{ opacity: 0.5 }}>— {pct}%</span></div>
      <div style={{ height: 8, background: 'var(--color-neutral-300)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'var(--color-accent)', borderRadius: 999 }} />
      </div>
    </>
  );
}

export function FormResults() {
  const state = useAppState();
  const { backToDiscovery, goFormBuilder, toggleInsight, sendInsights } = useAppActions();
  const discoveryName = state.stages.find(s => s.id === 'discovery')?.name ?? 'Descoberta';

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-ghost" onClick={backToDiscovery}>← {discoveryName}</button>
        <h1 style={{ font: '700 24px var(--font-heading)', margin: 0, flex: 1 }}>Resultados — 42 respostas</h1>
        <button type="button" className="btn btn-ghost" onClick={goFormBuilder}>Editar formulário</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        <div className="card elev-sm">
          <div className="card-title" style={{ fontSize: 14 }}>Como você avalia a facilidade de uso do app hoje?</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            {easeRows.map(row => <BarRow key={row.label} {...row} />)}
          </div>
        </div>
        <div className="card elev-sm">
          <div className="card-title" style={{ fontSize: 14 }}>Frequência de uso semanal</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            {frequencyRows.map(row => <BarRow key={row.label} {...row} />)}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 20 }}>
        <div className="card-kicker">Respostas abertas — selecione trechos para levar à Definição / Síntese</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
          {state.insights.map(ins => (
            <label
              key={ins.id}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 10, border: '2px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '10px 12px', fontSize: 13, cursor: 'pointer' }}
            >
              <input type="checkbox" checked={ins.checked} onChange={() => toggleInsight(ins.id)} />
              "{ins.text}"
            </label>
          ))}
        </div>
        <button type="button" className="btn btn-primary" style={{ marginTop: 14 }} onClick={sendInsights}>
          Enviar selecionados para o Affinity Map
        </button>
      </div>
    </div>
  );
}
