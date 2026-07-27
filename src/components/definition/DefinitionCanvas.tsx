import { useAppActions, useAppState } from '../../state/AppStateContext';
import { GroupsBoard } from './GroupsBoard';
import { JourneyMap } from './JourneyMap';

export function DefinitionCanvas() {
  const state = useAppState();
  const { goMap, setTabAffinity, setTabEmpathy, setTabJourney } = useAppActions();

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-ghost" onClick={goMap}>← Mapa</button>
        <h1 style={{ font: '700 24px var(--font-heading)', margin: 0, flex: 1 }}>Definição / Síntese</h1>
        <div className="seg" role="radiogroup" aria-label="Framework">
          <label className="seg-opt">
            <input type="radio" name="def-tab" checked={state.definitionTab === 'affinity'} onChange={setTabAffinity} />
            Affinity Map
          </label>
          <label className="seg-opt">
            <input type="radio" name="def-tab" checked={state.definitionTab === 'empathy'} onChange={setTabEmpathy} />
            Empathy Map
          </label>
          <label className="seg-opt">
            <input type="radio" name="def-tab" checked={state.definitionTab === 'journey'} onChange={setTabJourney} />
            Journey Map
          </label>
        </div>
      </div>

      {state.definitionTab !== 'journey' ? <GroupsBoard /> : <JourneyMap />}
    </div>
  );
}
