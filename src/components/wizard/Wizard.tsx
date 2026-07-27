import { useAppActions, useAppState } from '../../state/AppStateContext';
import { STAGE_CATALOG } from '../../data/stageCatalog';
import { catalogStagesUpTo, pickableCatalogStages } from '../../state/generateStages';

function StepIndicator({ index, label, active }: { index: number; label: string; active: boolean }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, opacity: active ? 1 : 0.4 }}>
      <span style={{ width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: active ? 'var(--color-accent)' : 'var(--color-neutral-500)', color: '#fff', font: '700 11px var(--font-body)' }}>
        {index}
      </span>
      {label}
    </span>
  );
}

function checkboxCardStyle(checked: boolean): React.CSSProperties {
  return {
    display: 'flex', alignItems: 'center', gap: 10,
    border: `2px solid ${checked ? 'var(--color-accent)' : 'var(--color-divider)'}`,
    borderRadius: 'var(--radius-md)', padding: 12, cursor: 'pointer', fontSize: 13,
  };
}

export function Wizard() {
  const state = useAppState();
  const { onNameChange, onDescChange, setWizardTarget, toggleStageSelection, wizardNext, wizardBack, wizardFinish } = useAppActions();

  const included = catalogStagesUpTo(state.wizardTargetStageId);
  const pickable = pickableCatalogStages(state.wizardTargetStageId);
  const totalSteps = 1 + pickable.length + 1;
  const targetIndex = STAGE_CATALOG.findIndex(s => s.id === state.wizardTargetStageId);

  const pickerIndex = state.wizardStep - 2;
  const currentPickerStage = pickerIndex >= 0 && pickerIndex < pickable.length ? pickable[pickerIndex] : null;
  const currentSelection = currentPickerStage ? (state.wizardStageSelections[currentPickerStage.id] ?? []) : [];
  const nextDisabled = currentPickerStage != null && currentSelection.length === 0;

  const isReviewStep = state.wizardStep === totalSteps;

  const stepLabels = ['Informações', ...pickable.map(s => s.name), 'Revisar mapa'];

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ font: '700 28px var(--font-heading)', margin: '0 0 20px' }}>Novo projeto</h1>
      <div style={{ display: 'flex', gap: 22, rowGap: 10, borderBottom: '2px solid var(--color-divider)', paddingBottom: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        {stepLabels.map((label, i) => (
          <StepIndicator key={label + i} index={i + 1} label={label} active={state.wizardStep >= i + 1} />
        ))}
      </div>

      {state.wizardStep === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="field">
            <label>Nome do projeto</label>
            <input className="input" value={state.wizardName} onChange={e => onNameChange(e.target.value)} />
          </div>
          <div className="field">
            <label>Descrição breve</label>
            <textarea className="input" rows={3} value={state.wizardDesc} onChange={e => onDescChange(e.target.value)} />
          </div>
          <div>
            <div className="field"><label>Até onde você quer levar esse projeto agora?</label></div>
            <p style={{ fontSize: 12, opacity: 0.6, margin: '0 0 10px' }}>
              Você poderá adicionar as próximas etapas depois, direto no mapa do projeto.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {STAGE_CATALOG.map((cs, i) => {
                const isIncluded = i <= targetIndex;
                return (
                  <label
                    key={cs.id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      border: `2px solid ${isIncluded ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                      borderRadius: 'var(--radius-md)', padding: '10px 14px', cursor: 'pointer',
                      fontSize: 13, opacity: isIncluded ? 1 : 0.55,
                    }}
                  >
                    <input type="radio" name="wizard-target" checked={cs.id === state.wizardTargetStageId} onChange={() => setWizardTarget(cs.id)} />
                    <span style={{ width: 22, height: 22, borderRadius: '50%', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isIncluded ? 'var(--color-accent)' : 'var(--color-neutral-500)', color: '#fff', font: '700 11px var(--font-body)' }}>
                      {i + 1}
                    </span>
                    {cs.name}
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {currentPickerStage && (
        <div>
          {currentPickerStage.objective && (
            <p style={{ fontSize: 13, opacity: 0.65, margin: '0 0 14px' }}>{currentPickerStage.objective}</p>
          )}
          {currentPickerStage.sections ? (
            currentPickerStage.sections.map(sec => (
              <div key={sec.id} style={{ marginBottom: 18 }}>
                <div className="card-kicker" style={{ marginBottom: 8 }}>{sec.label}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  {sec.items.map(it => (
                    <label key={it.id} style={checkboxCardStyle(currentSelection.includes(it.id))}>
                      <input
                        type="checkbox"
                        checked={currentSelection.includes(it.id)}
                        onChange={() => toggleStageSelection(currentPickerStage.id, it.id)}
                      />
                      {it.label}
                    </label>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
              {(currentPickerStage.items ?? []).map(it => (
                <label key={it.id} style={checkboxCardStyle(currentSelection.includes(it.id))}>
                  <input
                    type="checkbox"
                    checked={currentSelection.includes(it.id)}
                    onChange={() => toggleStageSelection(currentPickerStage.id, it.id)}
                  />
                  {it.label}
                </label>
              ))}
            </div>
          )}
          {nextDisabled && (
            <p style={{ fontSize: 12, color: 'var(--color-accent-700)', marginTop: 10 }}>Selecione ao menos um item para continuar.</p>
          )}
        </div>
      )}

      {isReviewStep && (
        <div>
          <p style={{ fontSize: 13, opacity: 0.65, margin: '0 0 14px' }}>Mapa gerado a partir das etapas e frameworks selecionados:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {included.map((cs, i) => {
              const count = cs.sections || cs.items ? (state.wizardStageSelections[cs.id]?.length ?? 0) : (cs.legacyActivities?.length ?? 0);
              return (
                <div key={cs.id} style={{ display: 'flex', alignItems: 'center', gap: 10, border: '2px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: 13 }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-text)', color: '#fff', font: '700 11px var(--font-body)' }}>
                    {i + 1}
                  </span>
                  <span style={{ flex: 1 }}>{cs.name}</span>
                  <span style={{ fontSize: 11, opacity: 0.55 }}>{count} {count === 1 ? 'item' : 'itens'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, borderTop: '2px solid var(--color-divider)', paddingTop: 18, marginTop: 22 }}>
        {state.wizardStep > 1 && (
          <button type="button" className="btn btn-ghost" onClick={wizardBack}>Voltar</button>
        )}
        {state.wizardStep < totalSteps && (
          <button type="button" className="btn btn-primary" disabled={nextDisabled} onClick={wizardNext}>Continuar</button>
        )}
        {isReviewStep && (
          <button type="button" className="btn btn-primary" onClick={wizardFinish}>Criar projeto</button>
        )}
      </div>
    </div>
  );
}
