import { useAppActions, useAppState } from '../../state/AppStateContext';

export function GroupsBoard() {
  const state = useAppState();
  const { addGroup, updateGroupTitle, deleteGroup, addGroupNote, updateNoteText, deleteNote } = useAppActions();

  const groups = state.definitionTab === 'empathy' ? state.empathyGroups : state.affinityGroups;

  return (
    <div>
      <button type="button" className="btn btn-secondary" style={{ marginBottom: 14 }} onClick={addGroup}>+ Grupo</button>
      <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
        {groups.map(grp => (
          <div key={grp.id} style={{ flex: 'none', width: 240, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', background: 'var(--color-bg)', display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input
                className="input"
                style={{ flex: 1, fontWeight: 700 }}
                value={grp.title}
                onChange={e => updateGroupTitle(grp.id, e.target.value)}
              />
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover grupo" onClick={() => deleteGroup(grp.id)}>✕</button>
            </div>
            {grp.notes.map(n => (
              <div key={n.id} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                <textarea
                  className="input"
                  rows={2}
                  style={{ flex: 1, fontSize: 12 }}
                  value={n.text}
                  onChange={e => updateNoteText(grp.id, n.id, e.target.value)}
                />
                <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover nota" onClick={() => deleteNote(grp.id, n.id)}>✕</button>
              </div>
            ))}
            <button type="button" className="btn btn-ghost" onClick={() => addGroupNote(grp.id)}>+ Nota</button>
          </div>
        ))}
      </div>
    </div>
  );
}
