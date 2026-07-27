import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppActions, useAppState } from '../state/AppStateContext';

const ACTIVITY_ID = 'd1';
const WORLD_W = 2400;
const WORLD_H = 1200;

type Phase = 'descobrir' | 'definir' | 'desenvolver' | 'entregar';

interface DDNote {
  id: string;
  phase: Phase;
  x: number;
  y: number;
  text: string;
  color: string;
  author: string;
}

interface DDData {
  notes: DDNote[];
  problemText: string;
  author: string;
}

const PHASES: { id: Phase; label: string; index: string; swatch: string; base: { x: number; y: number } }[] = [
  { id: 'descobrir', label: 'Descobrir', index: '01', swatch: 'var(--color-neutral-300)', base: { x: 260, y: 380 } },
  { id: 'definir', label: 'Definir', index: '02', swatch: 'var(--color-accent-200)', base: { x: 700, y: 380 } },
  { id: 'desenvolver', label: 'Desenvolver', index: '03', swatch: 'var(--color-neutral-400)', base: { x: 1360, y: 380 } },
  { id: 'entregar', label: 'Entregar', index: '04', swatch: 'var(--color-accent-400)', base: { x: 1800, y: 380 } },
];

const NOTE_COLORS = ['var(--color-neutral-200)', 'var(--color-neutral-400)', 'var(--color-accent-200)', 'var(--color-accent-400)'];

type DragState =
  | { type: 'pan'; startX: number; startY: number; startPanX: number; startPanY: number }
  | { type: 'note'; id: string; startX: number; startY: number; startNoteX: number; startNoteY: number };

export function DoubleDiamondEditor() {
  const state = useAppState();
  const { backToStage, updateActivityField } = useAppActions();

  const data = (state.activityData[ACTIVITY_ID] ?? {}) as Partial<DDData>;
  const notes = data.notes ?? [];
  const problemText = data.problemText ?? '';
  const author = data.author ?? 'Você';

  const [scale, setScale] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  // Mirrors `notes` so the window-level mousemove handler (bound once on mount) always reads fresh data.
  const notesRef = useRef(notes);
  notesRef.current = notes;

  const fitView = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nextScale = Math.min(rect.width / WORLD_W, rect.height / WORLD_H) * 0.92;
    setScale(nextScale);
    setPanX((rect.width - WORLD_W * nextScale) / 2);
    setPanY((rect.height - WORLD_H * nextScale) / 2);
  }, []);

  useEffect(() => {
    fitView();
    function onMove(e: MouseEvent) {
      const drag = dragRef.current;
      if (!drag) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (drag.type === 'pan') {
        setPanX(drag.startPanX + dx);
        setPanY(drag.startPanY + dy);
      } else {
        const nx = drag.startNoteX + dx;
        const ny = drag.startNoteY + dy;
        updateActivityField(ACTIVITY_ID, 'notes', notesRef.current.map(n => n.id === drag.id ? { ...n, x: nx, y: ny } : n));
      }
    }
    function onUp() { dragRef.current = null; }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  function zoomAround(anchorX: number, anchorY: number, factor: number) {
    const newScale = Math.min(2.5, Math.max(0.3, scale * factor));
    const worldX = (anchorX - panX) / scale;
    const worldY = (anchorY - panY) / scale;
    setScale(newScale);
    setPanX(anchorX - worldX * newScale);
    setPanY(anchorY - worldY * newScale);
  }

  function onWheel(e: React.WheelEvent) {
    e.preventDefault();
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    zoomAround(e.clientX - rect.left, e.clientY - rect.top, e.deltaY < 0 ? 1.1 : 0.9);
  }

  function zoomBy(factor: number) {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    zoomAround(rect.width / 2, rect.height / 2, factor);
  }

  function onViewportMouseDown(e: React.MouseEvent) {
    dragRef.current = { type: 'pan', startX: e.clientX, startY: e.clientY, startPanX: panX, startPanY: panY };
  }

  function onNoteMouseDown(note: DDNote, e: React.MouseEvent) {
    e.stopPropagation();
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'TEXTAREA' || tag === 'BUTTON') return;
    dragRef.current = { type: 'note', id: note.id, startX: e.clientX, startY: e.clientY, startNoteX: note.x, startNoteY: note.y };
  }

  function addNote(phase: Phase) {
    const zone = PHASES.find(p => p.id === phase)!;
    const count = notes.filter(n => n.phase === phase).length;
    const offset = (count % 6) * 34;
    const id = 'n' + Date.now() + Math.random().toString(36).slice(2, 7);
    const note: DDNote = { id, phase, x: zone.base.x + offset, y: zone.base.y + offset, text: '', color: zone.swatch, author: author || 'Você' };
    updateActivityField(ACTIVITY_ID, 'notes', [...notes, note]);
  }

  function updateNoteText(id: string, text: string) {
    updateActivityField(ACTIVITY_ID, 'notes', notes.map(n => n.id === id ? { ...n, text } : n));
  }
  function deleteNote(id: string) {
    updateActivityField(ACTIVITY_ID, 'notes', notes.filter(n => n.id !== id));
  }
  function setNoteColor(id: string, color: string) {
    updateActivityField(ACTIVITY_ID, 'notes', notes.map(n => n.id === id ? { ...n, color } : n));
  }
  function resetBoard() {
    if (!window.confirm('Limpar todas as notas e a declaração do problema deste quadro?')) return;
    updateActivityField(ACTIVITY_ID, 'notes', []);
    updateActivityField(ACTIVITY_ID, 'problemText', '');
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '12px 20px', borderBottom: '2px solid var(--color-divider)', flexWrap: 'wrap', background: 'var(--color-bg)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <button type="button" className="btn btn-ghost" onClick={backToStage}>← Descoberta do Problema</button>
          <span style={{ font: '700 18px var(--font-heading)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Double Diamond</span>
          <span style={{ fontSize: 13, opacity: 0.55 }}>editor visual</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {PHASES.map(p => (
            <button key={p.id} type="button" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => addNote(p.id)}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: p.swatch, flex: 'none' }} />
              + {p.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, opacity: 0.6 }}>
            Autor
            <input className="input" style={{ width: 110 }} value={author} onChange={e => updateActivityField(ACTIVITY_ID, 'author', e.target.value)} />
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: 2 }}>
            <button type="button" className="btn btn-icon" aria-label="Reduzir zoom" onClick={() => zoomBy(0.8)}>−</button>
            <span style={{ font: '600 12px ui-monospace, monospace', width: 44, textAlign: 'center' }}>{Math.round(scale * 100)}%</span>
            <button type="button" className="btn btn-icon" aria-label="Aumentar zoom" onClick={() => zoomBy(1.2)}>+</button>
          </div>
          <button type="button" className="btn btn-ghost" onClick={fitView}>Ajustar</button>
          <button type="button" className="btn btn-ghost" onClick={resetBoard}>Limpar quadro</button>
        </div>
      </div>

      <div
        ref={viewportRef}
        onWheel={onWheel}
        onMouseDown={onViewportMouseDown}
        style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'var(--color-bg)', cursor: 'grab', minHeight: 0 }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: WORLD_W, height: WORLD_H, transform: `translate(${panX}px, ${panY}px) scale(${scale})`, transformOrigin: '0 0' }}>

          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(circle, rgba(32,30,29,0.14) 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }} />

          <svg width={WORLD_W} height={WORLD_H} viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
            <polygon points="200,600 650,220 1100,600 650,980" style={{ fill: 'none', stroke: 'var(--color-text)', strokeWidth: 2 }} />
            <line x1={650} y1={220} x2={650} y2={980} style={{ stroke: 'var(--color-divider)', strokeWidth: 2 }} />
            <polygon points="1300,600 1750,220 2200,600 1750,980" style={{ fill: 'none', stroke: 'var(--color-text)', strokeWidth: 2 }} />
            <line x1={1750} y1={220} x2={1750} y2={980} style={{ stroke: 'var(--color-divider)', strokeWidth: 2 }} />
            <line x1={1100} y1={600} x2={1300} y2={600} style={{ stroke: 'var(--color-text)', strokeWidth: 2 }} />
          </svg>

          {PHASES.map((p, i) => (
            <div key={p.id} style={{ position: 'absolute', left: [200, 650, 1300, 1750][i], top: 1000, width: 450, pointerEvents: 'none' }}>
              <div style={{ font: '700 12px var(--font-heading)', letterSpacing: '.1em', color: 'var(--color-accent-700)' }}>{p.index}</div>
              <div style={{ font: '700 26px var(--font-heading)', textTransform: 'uppercase', color: 'var(--color-text)' }}>{p.label}</div>
            </div>
          ))}

          <div
            style={{ position: 'absolute', left: 200, top: 60, width: 2000, minHeight: 110, background: 'var(--color-bg)', border: '2px solid var(--color-divider)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: 'var(--shadow-sm)' }}
            onMouseDown={e => e.stopPropagation()}
          >
            <span style={{ font: '700 11px var(--font-heading)', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>Declaração do problema</span>
            <textarea
              value={problemText}
              onChange={e => updateActivityField(ACTIVITY_ID, 'problemText', e.target.value)}
              placeholder="Descreva o problema que este double diamond vai resolver..."
              style={{ border: 'none', background: 'transparent', resize: 'none', font: '400 16px var(--font-body)', color: 'var(--color-text)', outline: 'none', minHeight: 50 }}
            />
          </div>

          {notes.map(note => (
            <div
              key={note.id}
              onMouseDown={e => onNoteMouseDown(note, e)}
              style={{ position: 'absolute', left: note.x, top: note.y, width: 220, minHeight: 150, background: note.color, border: '2px solid var(--color-text)', borderRadius: 'var(--radius-md)', padding: 12, display: 'flex', flexDirection: 'column', gap: 8, cursor: 'grab', boxShadow: 'var(--shadow-sm)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                <span style={{ font: '700 10px var(--font-heading)', letterSpacing: '.08em', textTransform: 'uppercase', opacity: 0.6 }}>{note.author}</span>
                <button type="button" onClick={() => deleteNote(note.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', font: '700 14px var(--font-heading)', lineHeight: 1, opacity: 0.5, padding: 0 }}>×</button>
              </div>
              <textarea
                value={note.text}
                onChange={e => updateNoteText(note.id, e.target.value)}
                placeholder="Escreva aqui..."
                style={{ flex: 1, border: 'none', background: 'transparent', resize: 'none', font: '400 14px var(--font-body)', color: 'var(--color-text)', outline: 'none', minHeight: 70 }}
              />
              <div style={{ display: 'flex', gap: 6 }}>
                {NOTE_COLORS.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={e => { e.stopPropagation(); setNoteColor(note.id, c); }}
                    style={{ width: 16, height: 16, borderRadius: '50%', padding: 0, border: c === note.color ? '2px solid var(--color-text)' : '2px solid transparent', background: c, cursor: 'pointer', flex: 'none' }}
                  />
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
