import { useAppActions, useAppState } from '../state/AppStateContext';

export function Dashboard() {
  const state = useAppState();
  const { goMap, startWizard } = useAppActions();

  const totalStages = state.stages.length;
  const doneStagesCount = state.stages.filter(st => st.status === 'done').length;
  const active = state.stages.find(st => st.status === 'active') || state.stages[0];
  const activeIndex = state.stages.indexOf(active);
  const currentStageLabel = `Etapa ${activeIndex + 1} · ${active.name}`;
  const overallProgressPct = totalStages ? Math.round((doneStagesCount / totalStages) * 100) : 0;
  const discoveryStage = state.stages.find(s => s.id === 'discovery');
  const frameworkNames = discoveryStage?.activities.filter(a => a.section === 'discovery').map(a => a.label) ?? [];
  const frameworksSummary = frameworkNames.length ? frameworkNames.join(' + ') : 'Nenhum framework selecionado ainda';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ font: '700 28px var(--font-heading)', margin: 0 }}>Seus projetos</h1>
          <p style={{ opacity: 0.6, margin: '6px 0 0', fontSize: 13 }}>Time de produto/design · 1 projeto ativo</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={startWizard}>+ Novo projeto</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
        <div className="card elev-sm" style={{ cursor: 'pointer' }} onClick={goMap}>
          <div className="card-kicker">App bancário · Time Mobile</div>
          <div className="card-title">Designer Flow</div>
          <p className="card-body">{frameworksSummary}</p>
          <div style={{ margin: '10px 0' }}><span className="tag tag-accent">{currentStageLabel}</span></div>
          <div style={{ height: 6, background: 'var(--color-neutral-300)', position: 'relative', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: '0 auto 0 0', background: 'var(--color-accent)', width: `${overallProgressPct}%`, borderRadius: 999 }} />
          </div>
          <div className="card-meta" style={{ marginTop: 10 }}><span>{doneStagesCount} de {totalStages} etapas concluídas</span></div>
        </div>
        <div className="card elev-sm" style={{ opacity: 0.4, cursor: 'default' }}>
          <div className="card-kicker">Onboarding · Time Web</div>
          <div className="card-title">Ativação de novos clientes</div>
          <p className="card-body">Framework: Lean UX</p>
          <span className="tag tag-neutral">Exemplo ilustrativo</span>
        </div>
        <div className="card elev-sm" style={{ opacity: 0.4, cursor: 'default' }}>
          <div className="card-kicker">Pesquisa exploratória</div>
          <div className="card-title">Cartão de crédito PJ</div>
          <p className="card-body">Framework: Jobs to Be Done</p>
          <span className="tag tag-neutral">Exemplo ilustrativo</span>
        </div>
      </div>
    </div>
  );
}
