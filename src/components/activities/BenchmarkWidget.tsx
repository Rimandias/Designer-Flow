import { useAppActions, useAppState } from '../../state/AppStateContext';

interface BenchmarkRow {
  id: string;
  name: string;
  strengths: string;
  weaknesses: string;
  notes: string;
}

export function BenchmarkWidget({ activityId }: { activityId: string }) {
  const state = useAppState();
  const { updateActivityField } = useAppActions();
  const rows = (state.activityData[activityId]?.rows as BenchmarkRow[]) ?? [];

  function setRows(next: BenchmarkRow[]) {
    updateActivityField(activityId, 'rows', next);
  }
  function addRow() {
    setRows([...rows, { id: 'b' + Date.now(), name: 'Concorrente', strengths: '', weaknesses: '', notes: '' }]);
  }
  function updateRow(id: string, field: keyof BenchmarkRow, value: string) {
    setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
  }
  function removeRow(id: string) {
    setRows(rows.filter(r => r.id !== id));
  }

  return (
    <div>
      <p style={{ fontSize: 12, opacity: 0.65, marginBottom: 12 }}>
        Compare produtos ou concorrentes lado a lado: para cada um, registre pontos fortes, pontos fracos e o que vale trazer como referência.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map(r => (
          <div key={r.id} className="card elev-sm">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
              <input className="input" style={{ flex: 1, fontWeight: 600 }} value={r.name} onChange={e => updateRow(r.id, 'name', e.target.value)} />
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover" onClick={() => removeRow(r.id)}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
              <div className="field">
                <label>Pontos fortes</label>
                <textarea className="input" rows={2} value={r.strengths} onChange={e => updateRow(r.id, 'strengths', e.target.value)} />
              </div>
              <div className="field">
                <label>Pontos fracos</label>
                <textarea className="input" rows={2} value={r.weaknesses} onChange={e => updateRow(r.id, 'weaknesses', e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label>O que vale trazer como referência</label>
              <textarea className="input" rows={2} value={r.notes} onChange={e => updateRow(r.id, 'notes', e.target.value)} />
            </div>
          </div>
        ))}
        <button type="button" className="btn btn-secondary" style={{ width: 'fit-content' }} onClick={addRow}>+ Concorrente</button>
      </div>
    </div>
  );
}
