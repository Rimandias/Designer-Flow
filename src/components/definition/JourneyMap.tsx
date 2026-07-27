import { useAppActions, useAppState } from '../../state/AppStateContext';

export function JourneyMap() {
  const state = useAppState();
  const { addPhase, deletePhase, updatePhaseField } = useAppActions();

  return (
    <div>
      <button type="button" className="btn btn-secondary" style={{ marginBottom: 14 }} onClick={addPhase}>+ Fase</button>
      <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
        {state.journeyPhases.map(ph => (
          <div key={ph.id} style={{ flex: 'none', width: 240, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', background: 'var(--color-bg)', display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input
                className="input"
                style={{ flex: 1, fontWeight: 700 }}
                value={ph.title}
                onChange={e => updatePhaseField(ph.id, 'title', e.target.value)}
              />
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover fase" onClick={() => deletePhase(ph.id)}>✕</button>
            </div>
            <div className="field">
              <label style={{ fontSize: 11 }}>Ações do usuário</label>
              <textarea className="input" rows={2} style={{ fontSize: 12 }} value={ph.actions} onChange={e => updatePhaseField(ph.id, 'actions', e.target.value)} />
            </div>
            <div className="field">
              <label style={{ fontSize: 11 }}>Emoção</label>
              <input className="input" style={{ fontSize: 12 }} value={ph.emotion} onChange={e => updatePhaseField(ph.id, 'emotion', e.target.value)} />
            </div>
            <div className="field">
              <label style={{ fontSize: 11 }}>Pontos de dor</label>
              <textarea className="input" rows={2} style={{ fontSize: 12 }} value={ph.painPoints} onChange={e => updatePhaseField(ph.id, 'painPoints', e.target.value)} />
            </div>
            <div className="field">
              <label style={{ fontSize: 11 }}>Oportunidades</label>
              <textarea className="input" rows={2} style={{ fontSize: 12 }} value={ph.opportunities} onChange={e => updatePhaseField(ph.id, 'opportunities', e.target.value)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
