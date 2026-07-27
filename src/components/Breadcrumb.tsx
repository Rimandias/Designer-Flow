import { useAppActions, useAppState } from '../state/AppStateContext';

export function Breadcrumb() {
  const state = useAppState();
  const { goDashboard, goMap } = useAppActions();
  const { screen } = state;

  if (screen === 'dashboard') return null;

  let crumbStageName = '';
  if (screen === 'stage') {
    const stage = state.stages.find(st => st.id === state.activeStageId);
    crumbStageName = stage ? stage.name : '';
  } else if (screen === 'board') crumbStageName = 'Ideação';
  else if (screen === 'definition') crumbStageName = 'Definição / Síntese';
  else if (screen === 'form-builder') crumbStageName = 'Descoberta / Formulário';
  else if (screen === 'form-results') crumbStageName = 'Descoberta / Resultados';
  else if (screen === 'wizard') crumbStageName = 'Novo projeto';

  const crumbProjectOpacity = screen === 'map' ? 1 : 0.6;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 40px', borderBottom: '2px solid var(--color-divider)', fontSize: 13 }}>
      <a href="#" onClick={e => { e.preventDefault(); goDashboard(); }} style={{ opacity: 0.55, textDecoration: 'none' }}>Projetos</a>
      <span style={{ opacity: 0.35 }}>/</span>
      <a href="#" onClick={e => { e.preventDefault(); goMap(); }} style={{ textDecoration: 'none', opacity: crumbProjectOpacity }}>Designer Flow</a>
      {crumbStageName && (
        <>
          <span style={{ opacity: 0.35 }}>/</span>
          <span>{crumbStageName}</span>
        </>
      )}
    </div>
  );
}
