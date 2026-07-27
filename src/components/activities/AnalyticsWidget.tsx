const METRICS = [
  { label: 'Usuários ativos (30d)', value: '12,4K' },
  { label: 'Sessões', value: '38,2K' },
  { label: 'Taxa de conversão', value: '3,8%' },
  { label: 'Tempo médio na sessão', value: '4m 12s' },
];

const TOP_PAGES = [
  { label: 'Home', pct: 100 },
  { label: 'Pagamentos', pct: 62 },
  { label: 'Extrato', pct: 47 },
  { label: 'Perfil', pct: 21 },
];

export function AnalyticsWidget() {
  return (
    <div>
      <div className="card-kicker" style={{ marginBottom: 8 }}>Dashboard (mockado)</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 18 }}>
        {METRICS.map(m => (
          <div key={m.label} className="card elev-sm">
            <div style={{ fontSize: 11, opacity: 0.6 }}>{m.label}</div>
            <div className="card-title" style={{ fontSize: 20 }}>{m.value}</div>
          </div>
        ))}
      </div>
      <div className="card-kicker" style={{ marginBottom: 8 }}>Páginas mais visitadas</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {TOP_PAGES.map(p => (
          <div key={p.label}>
            <div style={{ fontSize: 12, marginBottom: 4 }}>{p.label} <span style={{ opacity: 0.5 }}>— {p.pct}%</span></div>
            <div style={{ height: 8, background: 'var(--color-neutral-300)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${p.pct}%`, background: 'var(--color-accent)', borderRadius: 999 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
