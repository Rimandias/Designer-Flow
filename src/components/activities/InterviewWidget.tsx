import { useState } from 'react';
import { useAppActions, useAppState } from '../../state/AppStateContext';
import { VideoToolsMock } from './VideoToolsMock';

export function InterviewWidget({ activityId }: { activityId: string }) {
  const state = useAppState();
  const { updateActivityField } = useAppActions();
  const data = state.activityData[activityId] as { emails?: string[]; notes?: Record<string, string> } | undefined;
  const emails = data?.emails ?? [];
  const notes = data?.notes ?? {};
  const [email, setEmail] = useState('');

  function addEmail() {
    const trimmed = email.trim();
    if (!trimmed || emails.includes(trimmed)) return;
    updateActivityField(activityId, 'emails', [...emails, trimmed]);
    setEmail('');
  }
  function removeEmail(target: string) {
    updateActivityField(activityId, 'emails', emails.filter(e => e !== target));
  }
  function setNote(target: string, text: string) {
    updateActivityField(activityId, 'notes', { ...notes, [target]: text });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div className="card-kicker" style={{ marginBottom: 8 }}>Participantes</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="input"
            placeholder="e-mail@exemplo.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addEmail(); } }}
          />
          <button type="button" className="btn btn-secondary" onClick={addEmail}>+ Adicionar</button>
        </div>
      </div>

      <VideoToolsMock activityId={activityId} />

      {emails.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card-kicker">Notas por participante</div>
          {emails.map(e => (
            <div key={e} className="card elev-sm">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{e}</span>
                <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover participante" onClick={() => removeEmail(e)}>✕</button>
              </div>
              <textarea
                className="input"
                rows={3}
                placeholder="O que aconteceu nessa entrevista?"
                value={notes[e] ?? ''}
                onChange={ev => setNote(e, ev.target.value)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
