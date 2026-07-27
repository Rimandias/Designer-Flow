# Designer Flow

Plataforma de pesquisa UX: um espaço de trabalho por etapa (Descoberta, Definição/Síntese, Ideação, Wireframe, UI, Prototipação, Teste de Usabilidade e Handoff) onde o time cria e edita artefatos reais — formulários, affinity map, empathy map, journey map, quadro de ideação — em vez de apenas rastrear status.

Recriação em React + TypeScript + Vite do protótipo hifi funcional (`UX Research Prototype.dc.html`), usando o design system **Modernist** (`src/styles/modernist.css`).

## Stack

- React 19 + TypeScript
- Vite
- CSS puro (design system Modernist — tokens em `src/styles/modernist.css`)

## Desenvolvimento

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção (type-check + vite build)
npm run lint      # oxlint
```

## Estrutura

- `src/state/` — estado único da aplicação (`AppStateContext`), tipos e dados iniciais (equivalente ao `state`/handlers do protótipo).
- `src/components/` — uma tela por arquivo (Dashboard, ProjectMap, StageWorkspace, FormBuilder, FormResults, IdeationBoard, `definition/` com Affinity/Empathy/Journey, `wizard/`).
- `src/styles/modernist.css` — tokens e componentes do design system Modernist (cores, tipografia Archivo, espaçamento, `.btn`/`.card`/`.tag`/`.field`/`.seg` etc.).

Navegação é toda em memória (sem roteador), espelhando o comportamento do protótipo original: dashboard → mapa do projeto → workspace de etapa / quadro de ideação / canvas de definição / wizard.
