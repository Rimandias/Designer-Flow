import { useAppActions, useAppState } from '../state/AppStateContext';

const dotGrid = {
  backgroundImage:
    'repeating-linear-gradient(0deg, transparent, transparent 27px, var(--color-neutral-200) 27px, var(--color-neutral-200) 28px), ' +
    'repeating-linear-gradient(90deg, transparent, transparent 27px, var(--color-neutral-200) 27px, var(--color-neutral-200) 28px)',
};

export function IdeationBoard() {
  const state = useAppState();
  const {
    goMap, setNative, setMiro,
    addNote, addCard, setCanvasRef, onNoteDown, onCanvasMove, onCanvasUp, onNoteBlur,
  } = useAppActions();

  const isNative = state.boardMode === 'native';

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-ghost" onClick={goMap}>← Mapa</button>
        <h1 style={{ font: '700 24px var(--font-heading)', margin: 0, flex: 1 }}>Ideação</h1>
        <div className="seg" role="radiogroup" aria-label="Modo">
          <label className="seg-opt">
            <input type="radio" name="board-mode" checked={isNative} onChange={setNative} />
            Quadro nativo
          </label>
          <label className="seg-opt">
            <input type="radio" name="board-mode" checked={!isNative} onChange={setMiro} />
            Preview Miro
          </label>
        </div>
      </div>

      {isNative ? (
        <div style={{ border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--color-divider)', padding: '10px 14px' }}>
            <button type="button" className="btn btn-secondary" onClick={addNote}>+ Nota</button>
            <button type="button" className="btn btn-secondary" onClick={addCard}>+ Card</button>
            <span style={{ width: 2, height: 22, background: 'var(--color-divider)', borderRadius: 999 }} />
            <span style={{ fontSize: 12, opacity: 0.55 }}>Arraste as notas para reorganizar · clique no texto para editar</span>
          </div>
          <div
            ref={setCanvasRef}
            onPointerMove={onCanvasMove}
            onPointerUp={onCanvasUp}
            onPointerLeave={onCanvasUp}
            style={{ position: 'relative', height: 440, overflow: 'hidden', ...dotGrid }}
          >
            {state.boardNotes.map(note => (
              <div
                key={note.id}
                onPointerDown={e => onNoteDown(note.id, e)}
                contentEditable
                suppressContentEditableWarning
                onBlur={e => onNoteBlur(note.id, e)}
                style={{
                  position: 'absolute', left: note.x, top: note.y, width: note.w,
                  padding: 12, background: note.bg, border: '2px solid var(--color-divider)', borderRadius: 'var(--radius-sm)',
                  fontSize: 12, cursor: 'grab', boxShadow: 'var(--shadow-sm)',
                }}
              >
                {note.text}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontSize: 12, opacity: 0.6 }}>Sincronizado há 5 min</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-ghost">Atualizar preview</button>
              <button type="button" className="btn btn-primary">Abrir no Miro</button>
            </div>
          </div>
          <div style={{ height: 380, border: '2px dashed var(--color-divider)', borderRadius: 'var(--radius-lg)', background: 'var(--color-neutral-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, opacity: 0.55, textAlign: 'center', padding: 20 }}>
            [ preview ao vivo do board Miro — Crazy 8's + Card Sorting ]
          </div>
        </div>
      )}
    </div>
  );
}
