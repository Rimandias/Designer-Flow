import { useAppActions, useAppState } from '../../state/AppStateContext';
import type { Group } from '../../state/types';

export function FrameworkCanvas({ activityId, intro, defaultColumns }: { activityId: string; intro: string; defaultColumns: string[] }) {
  const state = useAppState();
  const { updateActivityField } = useAppActions();
  const stored = state.activityData[activityId]?.groups as Group[] | undefined;
  const groups: Group[] = stored ?? defaultColumns.map((title, i) => ({ id: 'col' + i, title, notes: [] }));

  function setGroups(next: Group[]) {
    updateActivityField(activityId, 'groups', next);
  }
  function addGroup() {
    setGroups([...groups, { id: 'g' + Date.now(), title: 'Nova coluna', notes: [] }]);
  }
  function updateGroupTitle(id: string, value: string) {
    setGroups(groups.map(g => g.id === id ? { ...g, title: value } : g));
  }
  function deleteGroup(id: string) {
    setGroups(groups.filter(g => g.id !== id));
  }
  function addNote(id: string) {
    setGroups(groups.map(g => g.id === id ? { ...g, notes: [...g.notes, { id: 'n' + Date.now(), text: 'Nova nota' }] } : g));
  }
  function updateNote(groupId: string, noteId: string, value: string) {
    setGroups(groups.map(g => g.id !== groupId ? g : { ...g, notes: g.notes.map(n => n.id === noteId ? { ...n, text: value } : n) }));
  }
  function deleteNote(groupId: string, noteId: string) {
    setGroups(groups.map(g => g.id !== groupId ? g : { ...g, notes: g.notes.filter(n => n.id !== noteId) }));
  }

  return (
    <div>
      <p style={{ fontSize: 12, opacity: 0.65, marginBottom: 12 }}>{intro}</p>
      <button type="button" className="btn btn-secondary" style={{ marginBottom: 14 }} onClick={addGroup}>+ Coluna</button>
      <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
        {groups.map(grp => (
          <div key={grp.id} style={{ flex: 'none', width: 240, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', background: 'var(--color-bg)', display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input className="input" style={{ flex: 1, fontWeight: 700 }} value={grp.title} onChange={e => updateGroupTitle(grp.id, e.target.value)} />
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover coluna" onClick={() => deleteGroup(grp.id)}>✕</button>
            </div>
            {grp.notes.map(n => (
              <div key={n.id} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                <textarea className="input" rows={2} style={{ flex: 1, fontSize: 12 }} value={n.text} onChange={e => updateNote(grp.id, n.id, e.target.value)} />
                <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover nota" onClick={() => deleteNote(grp.id, n.id)}>✕</button>
              </div>
            ))}
            <button type="button" className="btn btn-ghost" onClick={() => addNote(grp.id)}>+ Nota</button>
          </div>
        ))}
      </div>
    </div>
  );
}
