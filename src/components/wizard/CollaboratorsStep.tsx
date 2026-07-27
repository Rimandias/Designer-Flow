import { useState } from 'react';
import { useAppActions, useAppState } from '../../state/AppStateContext';

const SUGGESTIONS = [
  { name: 'Ana Ferreira', role: 'Product Designer' },
  { name: 'Bruno Lima', role: 'Product Manager' },
  { name: 'Carla Souza', role: 'Eng Lead' },
  { name: 'Diego Alves', role: 'UX Researcher' },
];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase();
}

export function CollaboratorsStep() {
  const state = useAppState();
  const { addCollaborator, removeCollaborator } = useAppActions();
  const [name, setName] = useState('');

  const addedNames = new Set(state.wizardCollaborators.map(c => c.name));
  const suggestions = SUGGESTIONS.filter(s => !addedNames.has(s.name));

  function handleAdd() {
    const trimmed = name.trim();
    if (!trimmed) return;
    addCollaborator(trimmed);
    setName('');
  }

  return (
    <div>
      <p style={{ fontSize: 13, opacity: 0.65, margin: '0 0 14px' }}>
        Convide quem vai colaborar neste projeto. Por enquanto isso é só uma lista mockada — nenhuma conta é criada.
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <input
          className="input"
          placeholder="Nome ou e-mail"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
        />
        <button type="button" className="btn btn-secondary" onClick={handleAdd}>+ Convidar</button>
      </div>

      {state.wizardCollaborators.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {state.wizardCollaborators.map(c => (
            <div
              key={c.id}
              style={{ display: 'flex', alignItems: 'center', gap: 10, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '8px 12px' }}
            >
              <span style={{
                width: 30, height: 30, borderRadius: '50%', flex: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--color-accent-2-100)', color: 'var(--color-accent-2-700)',
                font: '700 12px var(--font-body)',
              }}>
                {initials(c.name)}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</div>
                <div style={{ fontSize: 11, opacity: 0.6 }}>{c.role}</div>
              </div>
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover colaborador" onClick={() => removeCollaborator(c.id)}>✕</button>
            </div>
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <div>
          <div className="card-kicker" style={{ marginBottom: 8 }}>Sugestões do time</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {suggestions.map(s => (
              <button
                key={s.name}
                type="button"
                className="btn btn-secondary"
                onClick={() => addCollaborator(s.name, s.role)}
              >
                + {s.name} · {s.role}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
