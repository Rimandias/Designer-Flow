import { useAppActions } from '../../state/AppStateContext';

export function DoubleDiamondLauncher() {
  const { openDoubleDiamond } = useAppActions();

  return (
    <div>
      <p style={{ fontSize: 12, opacity: 0.65, marginBottom: 12 }}>
        Editor visual com o diagrama do Double Diamond, notas adesivas por fase (Descobrir, Definir, Desenvolver, Entregar) e um campo para a declaração do problema.
      </p>
      <button type="button" className="btn btn-primary" onClick={openDoubleDiamond}>Abrir editor visual</button>
    </div>
  );
}
