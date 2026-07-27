# Designer Flow — Notas para trabalho futuro no repositório

> **Regra**: sempre que uma mudança relevante for feita no projeto (nova tela, novo padrão de dados, nova convenção de layout, etc.), **atualize este arquivo** na mesma sessão. Ele existe para que qualquer sessão futura (ou pessoa) retome o contexto sem precisar reler todo o histórico de commits.

## O que é o projeto

Plataforma de pesquisa UX: cada etapa de um processo de produto/design é um espaço de trabalho onde o time aplica frameworks reais (não é um rastreador de status). React 19 + TypeScript + Vite, sem backend — tudo roda em estado local (`AppStateContext`), é um protótipo funcional.

Design system: **Modernist**, tokens em `src/styles/modernist.css` — mas o tema visual já foi customizado a pedido do usuário: **fundo branco, cantos arredondados em todo o sistema, sombra leve em cards, cor primária `#8D59E8` (roxo) e secundária `#5871E8` (azul)**. Isso diverge da spec Modernist original (que pedia 0 de radius e paleta mono-vermelha) — qualquer novo componente deve seguir o tema **atual** (tokens em `:root` de `modernist.css`), não a documentação original do design system.

## Arquitetura de estado

Um único `AppStateContext` (`src/state/AppStateContext.tsx`) com `useState` + `useCallback`, dividido em dois contexts (`useAppState()` para ler, `useAppActions()` para despachar ações). Não há Redux/Zustand — é deliberadamente simples.

### Catálogo de etapas (o coração do modelo de dados)

`src/data/stageCatalog.ts` é a **fonte única de verdade** para:
- Quais etapas existem no sistema (`STAGE_CATALOG`, um array ordenado de `CatalogStage`).
- Quais frameworks/ferramentas cada etapa oferece (`sections` para etapas com sub-áreas como Descoberta, `items` para etapas com lista única, `legacyActivities` para etapas antigas sem catálogo selecionável ainda).

`src/state/generateStages.ts` consome esse catálogo para **gerar** o array `stages[]` de um projeto:
- `catalogStagesUpTo(targetStageId)` — corta o catálogo até a etapa escolhida no wizard ("até onde você quer levar esse projeto").
- `pickableCatalogStages(targetStageId)` — subconjunto que tem catálogo selecionável (hoje: Descoberta do Problema, Entendimento do Usuário, Mapeamento da Jornada, Ideação).
- `generateStages(targetStageId, selections)` — constrói os `Stage[]` de fato, usado tanto pelo wizard (`wizardFinish`) quanto pelo estado inicial da demo (`initialState.ts`).

**Isso significa**: o projeto "demo" que carrega ao abrir o app não é mais dado hardcoded solto — ele é gerado pela mesma função que o wizard usa, com `DEFAULT_TARGET_STAGE_ID` e `DEFAULT_STAGE_SELECTIONS` (também em `stageCatalog.ts`). Se adicionar um novo item ao catálogo, ele automaticamente vira uma opção no wizard e no "+ Adicionar framework/ferramenta" — não precisa tocar em `initialState.ts`.

### Etapas atuais no catálogo (nesta ordem)

1. **Descoberta do Problema** (`discovery`) — única etapa com duas seções: `Pesquisa` (8 métodos: entrevistas, shadowing, contextual inquiry, analytics, heatmaps, pesquisa quantitativa, benchmark, pesquisa de mercado) e `Discovery` (5 frameworks: Double Diamond, Lean Discovery, Design Thinking Empathize, Continuous Discovery Habits, JTBD).
2. **Entendimento do Usuário** (`user-understanding`) — User Interview, Persona, Proto Persona, Empathy Map, User Journey, Stakeholder Mapping. *Ainda sem interfaces ricas — só título/descrição genéricos.*
3. **Mapeamento da Jornada** (`journey-mapping`) — Customer Journey, Service Blueprint, User Journey Mapping, Experience Mapping. *Idem, genérico por enquanto.*
4. **Ideação** (`ideation`) — Design Sprint, Crazy 8, Brainwriting, SCAMPER, Lightning Decision Jam, Storyboarding (lista de frameworks do catálogo) — mas a **tela** dessa etapa é o quadro nativo de Ideação (drag-and-drop), não a `StageWorkspace` genérica.
5. **Definição / Síntese** (`definition`) — legado, mantido intacto (Affinity Map / Empathy Map / Journey Map). Não foi unificado com as etapas 2/3 novas porque o usuário não pediu explicitamente a remoção e o fluxo "enviar insights da pesquisa" depende dela. **Se o usuário pedir para consolidar/remover, avaliar com cuidado — quebra o botão "Enviar selecionados para o Affinity Map" em `FormResults`.**
6–10. Wireframe, UI, Prototipação, Teste de Usabilidade, Handoff — legado, `legacyActivities` fixas, sem catálogo selecionável ainda.

### Widgets por atividade (`Activity.kind`)

Cada atividade pode ter um `kind` (`src/state/types.ts` → `ActivityKind`) que decide qual componente renderiza no centro da `StageWorkspace`, via `src/components/activities/ActivityWidget.tsx`. Hoje:
- `interview`, `freeform`, `script`, `analytics`, `heatmap`, `quant-form`, `benchmark` → widgets específicos em `src/components/activities/*Widget.tsx` (etapa Descoberta / seção Pesquisa).
- `lean-discovery`, `empathize`, `continuous-discovery`, `jtbd` → `FrameworkCanvas` genérico (colunas de notas, mesmo padrão do Affinity/Empathy Map).
- `double-diamond` → **não** usa mais `FrameworkCanvas**. Mostra um botão "Abrir editor visual" (`DoubleDiamondLauncher`) que navega para uma tela full-bleed dedicada (`DoubleDiamondEditor.tsx`, screen `'double-diamond'`) com canvas pan/zoom, diagrama fixo em SVG e notas adesivas arrastáveis por fase — ver seção abaixo.
- Atividades sem `kind` (todas as de Entendimento do Usuário, Mapeamento da Jornada, Ideação, e as etapas legado) mostram só título + descrição + botão de concluir.

**Padrão estabelecido para "cada framework ter seu template visual"**: quando o usuário pedir uma interface rica para outro framework (ex.: Persona, Customer Journey, Crazy 8), o caminho é:
1. Adicionar um novo valor a `ActivityKind`.
2. Decidir se cabe como widget inline (dentro do `StageWorkspace`, como os da Pesquisa) ou como **tela dedicada** full-bleed (como o Double Diamond, quando o framework precisa de canvas/pan-zoom/muito espaço).
3. Se for tela dedicada: seguir o mesmo padrão do Double Diamond — novo valor em `Screen` (`types.ts`), ação `open<Nome>`/reuso de `backToStage` no `AppStateContext`, `Shell` em `App.tsx` já trata qualquer screen full-bleed via a flag `isFullBleedCanvas` (hoje só checa `'double-diamond'`, generalizar se houver mais de uma tela assim), dados persistidos via `activityData[activityId]` (bag genérico, não precisa de novo campo no `AppState`).
4. Registrar o `kind` no switch do `ActivityWidget.tsx`.

### Bag genérico de dados por atividade

`state.activityData: Record<activityId, Record<field, unknown>>` + ação `updateActivityField(activityId, field, value)`. Evita criar um campo novo no `AppState` para cada widget — cada widget lê/escreve seu próprio "bag" (ex.: `activityData['d1'] = { notes, problemText, author }` para o Double Diamond). Ids de item do catálogo são estáveis e globalmente únicos (exceto as `legacyActivities` das etapas 6–10, que reusam `a1`/`a2` entre si — sem problema, pois nada nelas usa `activityData`).

### Colaboradores

Por etapa, não mais um passo do wizard. `Stage.collaborators: Collaborator[]`, ações `addCollaborator(stageId, name, role?)` / `removeCollaborator(stageId, id)`, UI em `StageCollaborators.tsx` (dentro da coluna direita da `StageWorkspace`). Tudo mockado — sem criação de conta real.

## Wizard (`src/components/wizard/Wizard.tsx`)

Fluxo dinâmico, não mais um número fixo de passos:
1. **Informações** — nome, descrição, e o seletor "até onde você quer levar esse projeto agora" (`STAGE_CATALOG` inteiro, radio list; escolher a etapa N inclui 1..N).
2..N. **Um passo por etapa pickable** dentro do alcance escolhido (checkboxes multi-select, usando `sections`/`items` do catálogo).
N+1. **Revisar mapa** — lista as etapas que serão criadas e quantos itens cada uma tem.

`wizardFinish` chama `generateStages(wizardTargetStageId, wizardStageSelections)` e substitui `state.stages` de verdade — não é mais uma tela estática. Depois de criado, dá para: adicionar etapas que ficaram de fora (`+ Adicionar etapa` no mapa) e adicionar itens do catálogo que não foram marcados (`+ Adicionar framework/ferramenta` dentro da etapa), ambos via `AddItemDialog.tsx` (componente reutilizável de diálogo de seleção).

## Layout e responsividade

- Container principal: classe `.app-content` (`modernist.css`) — `max-width:1360px`, padding que reduz em `@media (max-width:640px)`.
- Grids de cards (Dashboard, ProjectMap, FormResults, Wizard) usam `repeat(auto-fit, minmax(Npx, 1fr))` — sem breakpoints manuais, colapsam sozinhos.
- `StageWorkspace`'s 3 colunas (`260px 1fr 300px`) usam a classe `.workspace-grid`, que vira 1 coluna abaixo de 900px (única responsividade que precisou de media query real, porque as colunas laterais têm largura fixa em px).
- `.nav` tem `flex-wrap: wrap`.
- Cabeçalhos de tela padronizados: `h1` de 28px + `marginBottom: 24` nas telas "de entrada" (Dashboard, ProjectMap, Wizard); `h1` de 24px + `marginBottom: 24` nas telas de workspace/detalhe (StageWorkspace, FormBuilder, FormResults, IdeationBoard, DefinitionCanvas). Manter esse padrão em telas novas.
- Textos como "← Descoberta" que citam o nome da etapa Descoberta são **derivados de `state.stages.find(s => s.id === 'discovery')?.name`**, nunca hardcoded — o nome pode mudar (já mudou de "Descoberta / Pesquisa" para "Descoberta do Problema").

## Telas full-bleed (sem `.app-content`)

Só o Double Diamond por enquanto (`screen === 'double-diamond'`). `App.tsx`'s `Shell` detecta via `isFullBleedCanvas` e renderiza a tela ocupando `100vh` menos Nav/Breadcrumb, sem max-width nem padding — necessário para canvas tipo Miro (pan/zoom, `overflow:hidden`). Ao adicionar uma segunda tela desse tipo, trocar o `screen === 'double-diamond'` por uma lista/Set de screens full-bleed.

## Coisas que ficaram pendentes / decisões assumidas sem confirmação explícita

- **Definição/Síntese** não foi removida nem fundida com as novas etapas 2/3 (ver acima) — confirmar com o usuário se é para manter, fundir ou remover.
- **Entendimento do Usuário**, **Mapeamento da Jornada** e os itens de **Ideação** ainda não têm telas/widgets dedicados como o Double Diamond — só o Double Diamond tem spec completa até agora. Quando o usuário mandar specs parecidas (como fez para Double Diamond), seguir o padrão descrito acima.
- Conteúdo da seção "Pesquisa de mercado" foi implementado como campo de texto livre (não a tabela estruturada do Benchmark) porque o texto original do usuário parecia ter reaproveitado por engano a instrução do Benchmark.

## Convenções de código

- Sem CSS-in-JS lib nem Tailwind — estilos são objetos inline (`style={{...}}`) usando os tokens CSS (`var(--color-...)`, `var(--space-...)`, `var(--radius-...)`) como valores, e classes do design system (`.btn`, `.card`, `.tag`, `.input`, `.seg`, `.field`, `.dialog`) sempre que o componente já existe — não reinventar.
- Cada tela nova segue o padrão: botão `← Nome anterior` (ghost) + `<h1>` + elementos à direita, tudo num `<div style={{display:'flex', alignItems:'center', gap:12, marginBottom:24, flexWrap:'wrap'}}>`.
- `npm run build` roda `tsc -b && vite build` — sempre validar com isso (ou `npx tsc --noEmit -p tsconfig.app.json` para só o typecheck) antes de considerar uma mudança pronta.
- QA visual: não há suite de testes automatizados. Validação é feita instalando `playwright` como devDependency temporária, rodando contra o Chromium pré-instalado em `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`, tirando screenshots, e **desinstalando o playwright antes de commitar** (não deve permanecer no `package.json`).
