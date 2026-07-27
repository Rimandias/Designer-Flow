import { useAppActions, useAppState } from '../../state/AppStateContext';
import { VideoToolsMock } from './VideoToolsMock';

export function ScriptWidget({ activityId }: { activityId: string }) {
  const state = useAppState();
  const { updateActivityField } = useAppActions();
  const value = (state.activityData[activityId]?.script as string) ?? '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <VideoToolsMock activityId={activityId} />
      <div className="field">
        <label>Roteiro da entrevista contextual</label>
        <textarea
          className="input"
          rows={8}
          placeholder="Escreva o roteiro de perguntas e observações para a sessão de Contextual Inquiry..."
          value={value}
          onChange={e => updateActivityField(activityId, 'script', e.target.value)}
        />
      </div>
    </div>
  );
}
