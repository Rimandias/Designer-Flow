import { useState } from 'react';

export function AddItemDialog({ buttonLabel, title, options, onSelect }: {
  buttonLabel: string;
  title: string;
  options: { id: string; label: string }[];
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  if (options.length === 0) return null;

  return (
    <>
      <button type="button" className="btn btn-ghost" onClick={() => setOpen(true)}>{buttonLabel}</button>
      {open && (
        <div className="dialog-backdrop" onClick={() => setOpen(false)}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <div className="dialog-title">{title}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 320, overflowY: 'auto' }}>
              {options.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  className="btn btn-secondary btn-block"
                  onClick={() => { onSelect(opt.id); setOpen(false); }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
