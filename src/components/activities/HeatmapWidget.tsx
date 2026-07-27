export function HeatmapWidget() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 12, opacity: 0.6 }}>Hotjar · sincronizado há 12 min</span>
        <button type="button" className="btn btn-ghost">Atualizar</button>
      </div>
      <div style={{
        position: 'relative', height: 320, borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        border: '1px solid var(--color-divider)', background: 'var(--color-neutral-100)',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background:
            'radial-gradient(120px 90px at 30% 35%, color-mix(in srgb, var(--color-accent) 55%, transparent), transparent 70%),'
            + 'radial-gradient(160px 100px at 65% 55%, color-mix(in srgb, var(--color-accent-2) 45%, transparent), transparent 70%),'
            + 'radial-gradient(90px 70px at 50% 82%, color-mix(in srgb, var(--color-accent) 35%, transparent), transparent 70%)',
        }} />
        <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, opacity: 0.55, textAlign: 'center', padding: 20 }}>
          [ heatmap mockado — cliques concentrados no topo e centro da tela ]
        </span>
      </div>
    </div>
  );
}
