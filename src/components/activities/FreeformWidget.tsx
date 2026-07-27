import { useAppActions, useAppState } from '../../state/AppStateContext';

export function FreeformWidget({ activityId, label, placeholder }: { activityId: string; label: string; placeholder: string }) {
  const state = useAppState();
  const { updateActivityField } = useAppActions();
  const value = (state.activityData[activityId]?.text as string) ?? '';

  return (
    <div className="field">
      <label>{label}</label>
      <textarea
        className="input"
        rows={8}
        placeholder={placeholder}
        value={value}
        onChange={e => updateActivityField(activityId, 'text', e.target.value)}
      />
    </div>
  );
}
