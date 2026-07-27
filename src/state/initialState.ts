import type { AppState } from './types';

export const initialState: AppState = {
  screen: 'dashboard',
  activeStageId: null,
  selectedActivityId: {},
  boardMode: 'native',
  definitionTab: 'affinity',
  wizardStep: 1,
  wizardName: 'Designer Flow',
  wizardDesc: 'Pesquisa e redesenho do app bancário',
  wizardCollaborators: [],
  activityData: {},
  frameworks: [
    { id: 'dt', label: 'Design Thinking', checked: true },
    { id: 'dd', label: 'Double Diamond', checked: true },
    { id: 'jtbd', label: 'Jobs to Be Done', checked: false },
    { id: 'leanux', label: 'Lean UX', checked: false },
  ],
  stages: [
    {
      id: 'discovery',
      name: 'Descoberta / Pesquisa',
      status: 'active',
      tools: [
        { name: 'Google Forms', connected: true },
        { name: 'Dovetail', connected: true },
        { name: 'Hotjar', connected: false },
      ],
      sections: [
        { id: 'pesquisas', label: 'Pesquisa' },
        { id: 'discovery', label: 'Discovery' },
      ],
      activities: [
        { id: 'p1', label: 'Entrevistas com usuários', done: false, desc: 'Conduza entrevistas 1:1 para entender comportamentos, motivações e dores reais dos usuários.', section: 'pesquisas', kind: 'interview' },
        { id: 'p2', label: 'Shadowing', done: false, desc: 'Observe o usuário em seu contexto real de uso, sem interferir, e registre o que for presenciado.', section: 'pesquisas', kind: 'freeform', freeformLabel: 'O que foi presenciado', freeformPlaceholder: 'Descreva o que você observou durante a sessão de shadowing...' },
        { id: 'p3', label: 'Contextual Inquiry', done: false, desc: 'Entreviste o usuário enquanto ele realiza a tarefa no próprio ambiente dele.', section: 'pesquisas', kind: 'script' },
        { id: 'p4', label: 'Analytics', done: false, desc: 'Acompanhe métricas de uso reais do produto para embasar hipóteses com dados quantitativos.', section: 'pesquisas', kind: 'analytics' },
        { id: 'p5', label: 'Heatmaps', done: false, desc: 'Visualize onde os usuários clicam, rolam e passam mais tempo na tela.', section: 'pesquisas', kind: 'heatmap' },
        { id: 'p6', label: 'Pesquisa quantitativa', done: false, desc: 'Colete respostas em escala com um formulário estruturado.', section: 'pesquisas', kind: 'quant-form' },
        { id: 'p7', label: 'Benchmark', done: false, desc: 'Compare o produto com concorrentes diretos e indiretos para identificar referências e lacunas.', section: 'pesquisas', kind: 'benchmark' },
        { id: 'p8', label: 'Pesquisa de mercado', done: false, desc: 'Entenda o cenário competitivo, tamanho de mercado e tendências do setor.', section: 'pesquisas', kind: 'freeform', freeformLabel: 'Pesquisa de mercado', freeformPlaceholder: 'Descreva o cenário de mercado: tamanho, principais players, tendências, público-alvo...' },
        { id: 'd1', label: 'Double Diamond (Discover)', done: false, desc: 'Fase de exploração ampla do problema, mapeando o espaço antes de convergir para um foco.', section: 'discovery', kind: 'double-diamond' },
        { id: 'd2', label: 'Lean Discovery', done: false, desc: 'Ciclos rápidos de validação de hipóteses de negócio e de usuário com o mínimo de esforço.', section: 'discovery', kind: 'lean-discovery' },
        { id: 'd3', label: 'Design Thinking (Empathize)', done: false, desc: 'Imersão e empatia com o usuário para entender necessidades, dores e contexto de uso.', section: 'discovery', kind: 'empathize' },
        { id: 'd4', label: 'Continuous Discovery Habits (Teresa Torres)', done: false, desc: 'Ritmo contínuo de conversas semanais com clientes para gerar insights de forma constante.', section: 'discovery', kind: 'continuous-discovery' },
        { id: 'd5', label: 'Jobs To Be Done (JTBD)', done: false, desc: 'Mapear o job funcional, social e emocional por trás do uso do app.', section: 'discovery', kind: 'jtbd' },
      ],
    },
    {
      id: 'definition',
      name: 'Definição / Síntese',
      status: 'active',
      tools: [
        { name: 'Miro', connected: false },
        { name: 'Notion', connected: false },
      ],
      activities: [],
    },
    {
      id: 'ideation',
      name: 'Ideação',
      status: 'todo',
      tools: [
        { name: 'Miro', connected: true },
        { name: 'Optimal Workshop', connected: false },
      ],
      activities: [
        { id: 'a1', label: "Crazy 8's", done: false, desc: 'Oito esboços rápidos em oito minutos por participante.' },
        { id: 'a2', label: 'Card Sorting', done: false, desc: 'Testar agrupamento de categorias com usuários reais.' },
      ],
    },
    {
      id: 'wireframe',
      name: 'Wireframe (Lo-fi)',
      status: 'todo',
      tools: [{ name: 'Figma', connected: false }],
      activities: [
        { id: 'a1', label: 'User / Task Flows', done: false, desc: 'Desenhar o fluxo de tarefas principal antes das telas.' },
        { id: 'a2', label: 'Wireframes de baixa fidelidade', done: false, desc: 'Estruturar telas-chave sem detalhes visuais.' },
      ],
    },
    {
      id: 'ui',
      name: 'UI / Alta Fidelidade',
      status: 'todo',
      tools: [{ name: 'Figma', connected: false }],
      activities: [
        { id: 'a1', label: 'Componentes Atomic Design', done: false, desc: 'Construir átomos, moléculas e organismos reutilizáveis.' },
        { id: 'a2', label: 'Aplicar guidelines da plataforma', done: false, desc: 'Alinhar com Material / HIG conforme o SO alvo.' },
      ],
    },
    {
      id: 'prototype',
      name: 'Prototipação',
      status: 'todo',
      tools: [
        { name: 'Figma', connected: false },
        { name: 'ProtoPie', connected: false },
      ],
      activities: [
        { id: 'a1', label: 'Protótipo de alta fidelidade', done: false, desc: 'Simular a navegação real com transições e estados.' },
      ],
    },
    {
      id: 'testing',
      name: 'Teste de Usabilidade',
      status: 'todo',
      tools: [{ name: 'Maze', connected: false }],
      activities: [
        { id: 'a1', label: 'Testes moderados', done: false, desc: 'Sessões guiadas com tarefas e heurísticas de Nielsen.' },
        { id: 'a2', label: 'A/B Testing', done: false, desc: 'Comparar variações com métricas de conversão.' },
      ],
    },
    {
      id: 'handoff',
      name: 'Handoff',
      status: 'todo',
      tools: [{ name: 'Figma Dev Mode', connected: false }],
      activities: [
        { id: 'a1', label: 'Especificação para dev', done: false, desc: 'Gerar specs, tokens e assets exportáveis para o time de engenharia.' },
      ],
    },
  ],
  boardNotes: [
    { id: 1, x: 40, y: 36, w: 150, text: 'E se o app avisasse antes de qualquer cobrança?', bg: 'var(--color-accent-100)' },
    { id: 2, x: 210, y: 70, w: 150, text: 'Modo simples para quem usa pouco o app', bg: 'var(--color-accent-100)' },
    { id: 3, x: 120, y: 200, w: 150, text: 'Assistente por voz no suporte', bg: 'var(--color-accent-100)' },
    { id: 4, x: 420, y: 60, w: 200, text: 'Central de notificações — agrupa cobranças, avisos e metas', bg: 'var(--color-neutral-200)' },
  ],
  formQuestions: [
    { id: 'q1', type: 'rating', label: 'Como você avalia a facilidade de uso do app hoje?', options: [] },
    { id: 'q2', type: 'choice', label: 'Frequência de uso semanal', options: [{ id: 'o1', value: 'Diariamente' }, { id: 'o2', value: '2-3x por semana' }, { id: 'o3', value: 'Raramente' }] },
    { id: 'q3', type: 'text', label: 'O que mais te frustra no app hoje?', options: [] },
  ],
  insights: [
    { id: 'i1', text: 'Não achei o menu de cartões, voltei 3 vezes sem querer', checked: false },
    { id: 'i2', text: 'Não sei se o pagamento passou, a tela não avisa nada', checked: false },
    { id: 'i3', text: 'Tem muitos passos antes de eu conseguir usar o app', checked: false },
    { id: 'i4', text: 'Os ícones do menu são confusos, não sei o que cada um faz', checked: false },
  ],
  affinityGroups: [
    { id: 'g1', title: 'Dificuldade de navegação', notes: [{ id: 'n1', text: 'Ícones confusos' }] },
    { id: 'g2', title: 'Falta de feedback visual', notes: [{ id: 'n2', text: 'Tela trava sem aviso' }] },
    { id: 'g3', title: 'Onboarding confuso', notes: [{ id: 'n3', text: 'Muitos passos antes de usar' }] },
  ],
  empathyGroups: [
    { id: 'e1', title: 'Diz', notes: [{ id: 'n1', text: '"Nunca sei se o pagamento foi feito"' }] },
    { id: 'e2', title: 'Pensa', notes: [{ id: 'n2', text: 'Será que fiz certo?' }] },
    { id: 'e3', title: 'Faz', notes: [{ id: 'n3', text: 'Tira print de cada comprovante' }] },
    { id: 'e4', title: 'Sente', notes: [{ id: 'n4', text: 'Insegurança com o próprio dinheiro' }] },
  ],
  journeyPhases: [
    { id: 'p1', title: 'Descobre o app', actions: 'Vê anúncio, baixa o app', emotion: 'Curioso', painPoints: 'Não entende o benefício principal', opportunities: 'Mensagem de valor mais clara na loja de apps' },
    { id: 'p2', title: 'Cadastro', actions: 'Preenche dados, envia documentos', emotion: 'Impaciente', painPoints: 'Etapa de documentos é longa', opportunities: 'Permitir concluir depois e usar em modo limitado' },
    { id: 'p3', title: 'Primeiro uso', actions: 'Explora o menu, faz um pagamento', emotion: 'Inseguro', painPoints: 'Sem confirmação clara da ação', opportunities: 'Feedback visual imediato em cada ação' },
  ],
};
