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
import { DoubleDiamondEditor } from './components/DoubleDiamondEditor';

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
    case 'double-diamond': return <DoubleDiamondEditor />;
    default: return null;
  }
}

function Shell() {
  const { screen } = useAppState();
  const isFullBleedCanvas = screen === 'double-diamond';

  return (
    <div
      style={{
        minHeight: '100vh',
        height: isFullBleedCanvas ? '100vh' : undefined,
        display: isFullBleedCanvas ? 'flex' : undefined,
        flexDirection: isFullBleedCanvas ? 'column' : undefined,
        overflow: isFullBleedCanvas ? 'hidden' : undefined,
        background: 'var(--color-bg)',
        fontFamily: 'var(--font-body)',
        color: 'var(--color-text)',
      }}
    >
      <Nav />
      <Breadcrumb />
      {isFullBleedCanvas ? (
        <div style={{ flex: 1, minHeight: 0 }}>
          <Screen />
        </div>
      ) : (
        <div className="app-content">
          <Screen />
        </div>
      )}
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
