import { useAppActions, useAppState } from '../../state/AppStateContext';

const VIDEO_TOOLS = ['Google Meet', 'Zoom', 'Microsoft Teams'];

export function VideoToolsMock({ activityId }: { activityId: string }) {
  const state = useAppState();
  const { updateActivityField } = useAppActions();
  const connected = (state.activityData[activityId]?.videoTools as Record<string, boolean>) ?? {};

  function toggle(name: string) {
    updateActivityField(activityId, 'videoTools', { ...connected, [name]: !connected[name] });
  }

  return (
    <div>
      <div className="card-kicker" style={{ marginBottom: 8 }}>Ferramentas de chamada</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {VIDEO_TOOLS.map(name => (
          <button
            key={name}
            type="button"
            className="btn btn-secondary"
            onClick={() => toggle(name)}
          >
            {connected[name] ? '✓ ' : '+ '}{name}
          </button>
        ))}
      </div>
    </div>
  );
}
