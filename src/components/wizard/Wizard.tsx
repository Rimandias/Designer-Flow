import { useAppActions, useAppState } from '../../state/AppStateContext';
import { CollaboratorsStep } from './CollaboratorsStep';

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

export function Wizard() {
  const state = useAppState();
  const { onNameChange, onDescChange, toggleFramework, wizardNext, wizardBack, wizardFinish } = useAppActions();

  const anyFrameworkChecked = state.frameworks.some(f => f.checked);
  const noFrameworkSelected = state.wizardStep === 3 && !anyFrameworkChecked;
  const wizardNextDisabled = state.wizardStep === 3 && !anyFrameworkChecked;

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ font: '700 26px var(--font-heading)', margin: '0 0 20px' }}>Novo projeto</h1>
      <div style={{ display: 'flex', gap: 22, borderBottom: '2px solid var(--color-divider)', paddingBottom: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <StepIndicator index={1} label="Informações" active={state.wizardStep >= 1} />
        <StepIndicator index={2} label="Colaboradores" active={state.wizardStep >= 2} />
        <StepIndicator index={3} label="Frameworks" active={state.wizardStep >= 3} />
        <StepIndicator index={4} label="Revisar mapa" active={state.wizardStep >= 4} />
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
        </div>
      )}

      {state.wizardStep === 2 && <CollaboratorsStep />}

      {state.wizardStep === 3 && (
        <div>
          <p style={{ fontSize: 13, opacity: 0.65, margin: '0 0 14px' }}>Escolha quantos frameworks quiser combinar — as 8 etapas se ajustam às técnicas selecionadas.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {state.frameworks.map(fw => (
              <label
                key={fw.id}
                style={{ display: 'flex', alignItems: 'center', gap: 10, border: `2px solid ${fw.checked ? 'var(--color-accent)' : 'var(--color-divider)'}`, borderRadius: 'var(--radius-md)', padding: 12, cursor: 'pointer', fontSize: 13 }}
              >
                <input type="checkbox" checked={fw.checked} onChange={() => toggleFramework(fw.id)} />
                {fw.label}
              </label>
            ))}
          </div>
          {noFrameworkSelected && (
            <p style={{ fontSize: 12, color: 'var(--color-accent-700)', marginTop: 10 }}>Selecione ao menos um framework para continuar.</p>
          )}
        </div>
      )}

      {state.wizardStep === 4 && (
        <div>
          <p style={{ fontSize: 13, opacity: 0.65, margin: '0 0 14px' }}>Mapa gerado a partir dos frameworks selecionados:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {state.stages.map((st, i) => (
              <div key={st.id} style={{ display: 'flex', alignItems: 'center', gap: 10, border: '2px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: 13 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-text)', color: '#fff', font: '700 11px var(--font-body)' }}>
                  {i + 1}
                </span>
                {st.name}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, borderTop: '2px solid var(--color-divider)', paddingTop: 18, marginTop: 22 }}>
        {state.wizardStep > 1 && (
          <button type="button" className="btn btn-ghost" onClick={wizardBack}>Voltar</button>
        )}
        {state.wizardStep < 4 && (
          <button type="button" className="btn btn-primary" disabled={wizardNextDisabled} onClick={wizardNext}>Continuar</button>
        )}
        {state.wizardStep === 4 && (
          <button type="button" className="btn btn-primary" onClick={wizardFinish}>Criar projeto</button>
        )}
      </div>
    </div>
  );
}
