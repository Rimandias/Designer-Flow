import { useAppActions, useAppState } from '../state/AppStateContext';
import type { QuestionType } from '../state/types';

const typeLabels: Record<QuestionType, string> = {
  text: 'Texto',
  choice: 'Múltipla escolha',
  rating: 'Escala',
};

export function FormBuilder() {
  const state = useAppState();
  const {
    backToDiscovery, goFormResults,
    updateQuestionLabel, deleteQuestion, addOption, updateOption, deleteOption,
    addTextQuestion, addChoiceQuestion, addRatingQuestion,
  } = useAppActions();
  const discoveryName = state.stages.find(s => s.id === 'discovery')?.name ?? 'Descoberta';

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-ghost" onClick={backToDiscovery}>← {discoveryName}</button>
        <h1 style={{ font: '700 24px var(--font-heading)', margin: 0, flex: 1 }}>Formulário — Entrevistas quantitativas</h1>
        <button type="button" className="btn btn-primary" onClick={goFormResults}>Ver resultados</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 720 }}>
        {state.formQuestions.map(q => (
          <div key={q.id} className="card elev-sm">
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
              <input
                className="input"
                style={{ flex: 1 }}
                value={q.label}
                onChange={e => updateQuestionLabel(q.id, e.target.value)}
              />
              <span className="tag tag-neutral">{typeLabels[q.type]}</span>
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover" onClick={() => deleteQuestion(q.id)}>✕</button>
            </div>
            {q.type === 'choice' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {q.options.map(opt => (
                  <div key={opt.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input className="input" value={opt.value} onChange={e => updateOption(q.id, opt.id, e.target.value)} />
                    <button type="button" className="btn btn-ghost btn-icon" aria-label="Remover opção" onClick={() => deleteOption(q.id, opt.id)}>✕</button>
                  </div>
                ))}
                <button type="button" className="btn btn-ghost" style={{ width: 'fit-content' }} onClick={() => addOption(q.id)}>+ Opção</button>
              </div>
            )}
            {q.type === 'text' && (
              <div style={{ border: '2px dashed var(--color-divider)', borderRadius: 'var(--radius-md)', background: 'var(--color-neutral-100)', padding: 10, fontSize: 12, opacity: 0.55 }}>
                campo de resposta em texto livre
              </div>
            )}
            {q.type === 'rating' && (
              <div style={{ display: 'flex', gap: 6 }}>★ ★ ★ ★ ★</div>
            )}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={addTextQuestion}>+ Pergunta de texto</button>
          <button type="button" className="btn btn-secondary" onClick={addChoiceQuestion}>+ Múltipla escolha</button>
          <button type="button" className="btn btn-secondary" onClick={addRatingQuestion}>+ Escala</button>
        </div>
      </div>
    </div>
  );
}
