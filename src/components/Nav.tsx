import { useAppActions, useAppState } from '../state/AppStateContext';

export function Nav() {
  const { screen } = useAppState();
  const { goDashboard, startWizard } = useAppActions();

  return (
    <nav className="nav">
      <span className="nav-brand" style={{ cursor: 'pointer' }} onClick={goDashboard}>Designer Flow</span>
      <a
        href="#"
        onClick={e => { e.preventDefault(); goDashboard(); }}
        aria-current={screen === 'dashboard' ? 'page' : undefined}
      >
        Projetos
      </a>
      <a href="#" onClick={e => e.preventDefault()}>Biblioteca de templates</a>
      <a href="#" onClick={e => e.preventDefault()}>Integrações</a>
      <button type="button" className="btn btn-primary" onClick={startWizard}>+ Novo projeto</button>
    </nav>
  );
}
