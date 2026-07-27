import { AppStateProvider, useAppState } from './state/AppStateContext';
import { Nav } from './components/Nav';
import { Breadcrumb } from './components/Breadcrumb';
import { Dashboard } from './components/Dashboard';
import { ProjectMap } from './components/ProjectMap';
import { StageWorkspace } from './components/StageWorkspace';
import { FormBuilder } from './components/FormBuilder';
import { FormResults } from './components/FormResults';
import { IdeationBoard } from './components/IdeationBoard';
import { DefinitionCanvas } from './components/definition/DefinitionCanvas';
import { Wizard } from './components/wizard/Wizard';

function Screen() {
  const { screen } = useAppState();
  switch (screen) {
    case 'dashboard': return <Dashboard />;
    case 'map': return <ProjectMap />;
    case 'stage': return <StageWorkspace />;
    case 'board': return <IdeationBoard />;
    case 'definition': return <DefinitionCanvas />;
    case 'form-builder': return <FormBuilder />;
    case 'form-results': return <FormResults />;
    case 'wizard': return <Wizard />;
    default: return null;
  }
}

function Shell() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-neutral-100)', fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>
      <Nav />
      <Breadcrumb />
      <div style={{ padding: '32px 40px 80px', maxWidth: 1360, margin: '0 auto' }}>
        <Screen />
      </div>
    </div>
  );
}

function App() {
  return (
    <AppStateProvider>
      <Shell />
    </AppStateProvider>
  );
}

export default App;
