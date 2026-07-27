import { useState } from 'react';
import { useAppActions } from '../state/AppStateContext';
import type { Collaborator } from '../state/types';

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

export function StageCollaborators({ stageId, collaborators }: { stageId: string; collaborators: Collaborator[] }) {
  const { addCollaborator, removeCollaborator } = useAppActions();
  const [name, setName] = useState('');

  const addedNames = new Set(collaborators.map(c => c.name));
  const suggestions = SUGGESTIONS.filter(s => !addedNames.has(s.name));

  function handleAdd() {
    const trimmed = name.trim();
    if (!trimmed) return;
    addCollaborator(stageId, trimmed);
    setName('');
  }

  return (
    <div>
      <div className="card-kicker" style={{ marginBottom: 8 }}>Colaboradores desta etapa</div>

      {collaborators.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
          {collaborators.map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '6px 8px' }}>
              <span style={{
                width: 26, height: 26, borderRadius: '50%', flex: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--color-accent-2-100)', color: 'var(--color-accent-2-700)',
                font: '700 11px var(--font-body)',
              }}>
                {initials(c.name)}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
                <div style={{ fontSize: 10, opacity: 0.6 }}>{c.role}</div>
              </div>
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover colaborador" onClick={() => removeCollaborator(stageId, c.id)}>✕</button>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <input
          className="input"
          placeholder="Nome ou e-mail"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
        />
        <button type="button" className="btn btn-secondary" onClick={handleAdd}>+</button>
      </div>

      {suggestions.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {suggestions.map(s => (
            <button
              key={s.name}
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: 11 }}
              onClick={() => addCollaborator(stageId, s.name, s.role)}
            >
              + {s.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
