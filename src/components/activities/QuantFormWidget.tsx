import { useAppActions, useAppState } from '../../state/AppStateContext';

export function QuantFormWidget({ activityId }: { activityId: string }) {
  const state = useAppState();
  const { goFormBuilder, goFormResults, updateActivityField } = useAppActions();
  const createdOnGoogleForms = !!state.activityData[activityId]?.googleForms;

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button type="button" className="btn btn-primary" onClick={goFormBuilder}>Criar / editar formulário</button>
      <button type="button" className="btn btn-secondary" onClick={goFormResults}>Ver resultados</button>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => updateActivityField(activityId, 'googleForms', !createdOnGoogleForms)}
      >
        {createdOnGoogleForms ? '✓ Criado no Google Forms' : 'Criar com Google Forms'}
      </button>
    </div>
  );
}
