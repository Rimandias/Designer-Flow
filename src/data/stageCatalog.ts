import type { ActivityKind, Tool } from '../state/types';

export interface CatalogItem {
  id: string;
  label: string;
  desc: string;
  kind?: ActivityKind;
}

export interface CatalogSection {
  id: string;
  label: string;
  items: CatalogItem[];
}

export interface CatalogActivity {
  id: string;
  label: string;
  desc: string;
}

export interface CatalogStage {
  id: string;
  name: string;
  objective?: string;
  tools: Tool[];
  /** Stages with more than one pickable group (e.g. Descoberta: Pesquisa + Discovery). */
  sections?: CatalogSection[];
  /** Stages with a single pickable list of frameworks/methods. */
  items?: CatalogItem[];
  /** Legacy stages that don't have a pickable catalog yet — always seeded with this fixed set. */
  legacyActivities?: CatalogActivity[];
}

export const STAGE_CATALOG: CatalogStage[] = [
  {
    id: 'discovery',
    name: 'Descoberta do Problema',
    objective: 'Encontrar um problema relevante antes de pensar em soluções.',
    tools: [
      { name: 'Google Forms', connected: true },
      { name: 'Dovetail', connected: true },
      { name: 'Hotjar', connected: false },
    ],
    sections: [
      {
        id: 'pesquisas',
        label: 'Pesquisa',
        items: [
          { id: 'p1', label: 'Entrevistas com usuários', desc: 'Conduza entrevistas 1:1 para entender comportamentos, motivações e dores reais dos usuários.', kind: 'interview' },
          { id: 'p2', label: 'Shadowing', desc: 'Observe o usuário em seu contexto real de uso, sem interferir, e registre o que for presenciado.', kind: 'freeform' },
          { id: 'p3', label: 'Contextual Inquiry', desc: 'Entreviste o usuário enquanto ele realiza a tarefa no próprio ambiente dele.', kind: 'script' },
          { id: 'p4', label: 'Analytics', desc: 'Acompanhe métricas de uso reais do produto para embasar hipóteses com dados quantitativos.', kind: 'analytics' },
          { id: 'p5', label: 'Heatmaps', desc: 'Visualize onde os usuários clicam, rolam e passam mais tempo na tela.', kind: 'heatmap' },
          { id: 'p6', label: 'Pesquisa quantitativa', desc: 'Colete respostas em escala com um formulário estruturado.', kind: 'quant-form' },
          { id: 'p7', label: 'Benchmark', desc: 'Compare o produto com concorrentes diretos e indiretos para identificar referências e lacunas.', kind: 'benchmark' },
          { id: 'p8', label: 'Pesquisa de mercado', desc: 'Entenda o cenário competitivo, tamanho de mercado e tendências do setor.', kind: 'freeform' },
        ],
      },
      {
        id: 'discovery',
        label: 'Discovery',
        items: [
          { id: 'd1', label: 'Double Diamond (Discover)', desc: 'Fase de exploração ampla do problema, mapeando o espaço antes de convergir para um foco.', kind: 'double-diamond' },
          { id: 'd2', label: 'Lean Discovery', desc: 'Ciclos rápidos de validação de hipóteses de negócio e de usuário com o mínimo de esforço.', kind: 'lean-discovery' },
          { id: 'd3', label: 'Design Thinking (Empathize)', desc: 'Imersão e empatia com o usuário para entender necessidades, dores e contexto de uso.', kind: 'empathize' },
          { id: 'd4', label: 'Continuous Discovery Habits (Teresa Torres)', desc: 'Ritmo contínuo de conversas semanais com clientes para gerar insights de forma constante.', kind: 'continuous-discovery' },
          { id: 'd5', label: 'Jobs To Be Done (JTBD)', desc: 'Mapear o job funcional, social e emocional por trás do uso do app.', kind: 'jtbd' },
        ],
      },
    ],
  },
  {
    id: 'user-understanding',
    name: 'Entendimento do Usuário',
    objective: 'Compreender profundamente quem é o usuário.',
    tools: [],
    items: [
      { id: 'uu1', label: 'User Interview', desc: 'Converse diretamente com usuários reais para entender comportamentos, motivações e contexto de uso.' },
      { id: 'uu2', label: 'Persona', desc: 'Construa um perfil representativo dos seus usuários a partir de padrões reais de comportamento e necessidade.' },
      { id: 'uu3', label: 'Proto Persona', desc: 'Registre suposições iniciais sobre o usuário antes de validar com pesquisa real.' },
      { id: 'uu4', label: 'Empathy Map', desc: 'Organize o que o usuário diz, pensa, faz e sente para entender sua experiência.' },
      { id: 'uu5', label: 'User Journey', desc: 'Visualize a jornada do usuário com o produto, etapa a etapa.' },
      { id: 'uu6', label: 'Stakeholder Mapping', desc: 'Identifique e organize as partes interessadas envolvidas no produto e seus interesses.' },
    ],
  },
  {
    id: 'journey-mapping',
    name: 'Mapeamento da Jornada',
    tools: [],
    items: [
      { id: 'jm1', label: 'Customer Journey', desc: 'Mapeie a experiência do cliente do início ao fim, incluindo pontos de contato fora do produto.' },
      { id: 'jm2', label: 'Service Blueprint', desc: 'Detalhe os bastidores do serviço: o que o usuário vê e o que acontece por trás de cada etapa.' },
      { id: 'jm3', label: 'User Journey Mapping', desc: 'Documente ações, pensamentos e emoções do usuário ao longo de uma tarefa específica.' },
      { id: 'jm4', label: 'Experience Mapping', desc: 'Mapeie a experiência em um nível mais amplo, sem se prender a um produto específico.' },
    ],
  },
  {
    id: 'ideation',
    name: 'Ideação',
    tools: [
      { name: 'Miro', connected: true },
      { name: 'Optimal Workshop', connected: false },
    ],
    items: [
      { id: 'id1', label: 'Design Sprint', desc: 'Processo estruturado de 5 dias para ir do problema ao protótipo testável.' },
      { id: 'id2', label: 'Crazy 8', desc: 'Oito esboços rápidos em oito minutos para gerar variações de ideias rapidamente.' },
      { id: 'id3', label: 'Brainwriting', desc: 'Geração silenciosa e individual de ideias por escrito, depois compartilhadas em grupo.' },
      { id: 'id4', label: 'SCAMPER', desc: 'Checklist de perguntas (Substituir, Combinar, Adaptar...) para provocar novas ideias a partir do que já existe.' },
      { id: 'id5', label: 'Lightning Decision Jam', desc: 'Dinâmica rápida para transformar problemas em ações concretas sem longas discussões.' },
      { id: 'id6', label: 'Storyboarding', desc: 'Conte a experiência do usuário em quadros sequenciais, como uma história em quadrinhos.' },
    ],
  },
  {
    id: 'definition',
    name: 'Definição / Síntese',
    tools: [
      { name: 'Miro', connected: false },
      { name: 'Notion', connected: false },
    ],
    legacyActivities: [],
  },
  {
    id: 'wireframe',
    name: 'Wireframe (Lo-fi)',
    tools: [{ name: 'Figma', connected: false }],
    legacyActivities: [
      { id: 'a1', label: 'User / Task Flows', desc: 'Desenhar o fluxo de tarefas principal antes das telas.' },
      { id: 'a2', label: 'Wireframes de baixa fidelidade', desc: 'Estruturar telas-chave sem detalhes visuais.' },
    ],
  },
  {
    id: 'ui',
    name: 'UI / Alta Fidelidade',
    tools: [{ name: 'Figma', connected: false }],
    legacyActivities: [
      { id: 'a1', label: 'Componentes Atomic Design', desc: 'Construir átomos, moléculas e organismos reutilizáveis.' },
      { id: 'a2', label: 'Aplicar guidelines da plataforma', desc: 'Alinhar com Material / HIG conforme o SO alvo.' },
    ],
  },
  {
    id: 'prototype',
    name: 'Prototipação',
    tools: [
      { name: 'Figma', connected: false },
      { name: 'ProtoPie', connected: false },
    ],
    legacyActivities: [
      { id: 'a1', label: 'Protótipo de alta fidelidade', desc: 'Simular a navegação real com transições e estados.' },
    ],
  },
  {
    id: 'testing',
    name: 'Teste de Usabilidade',
    tools: [{ name: 'Maze', connected: false }],
    legacyActivities: [
      { id: 'a1', label: 'Testes moderados', desc: 'Sessões guiadas com tarefas e heurísticas de Nielsen.' },
      { id: 'a2', label: 'A/B Testing', desc: 'Comparar variações com métricas de conversão.' },
    ],
  },
  {
    id: 'handoff',
    name: 'Handoff',
    tools: [{ name: 'Figma Dev Mode', connected: false }],
    legacyActivities: [
      { id: 'a1', label: 'Especificação para dev', desc: 'Gerar specs, tokens e assets exportáveis para o time de engenharia.' },
    ],
  },
];

export const DEFAULT_TARGET_STAGE_ID = 'handoff';

export const DEFAULT_STAGE_SELECTIONS: Record<string, string[]> = {
  discovery: ['p1', 'p6', 'd1', 'd5'],
  'user-understanding': ['uu2', 'uu4'],
  'journey-mapping': ['jm1'],
  ideation: ['id2', 'id3'],
};

export function findCatalogStage(id: string): CatalogStage | undefined {
  return STAGE_CATALOG.find(s => s.id === id);
}

export function catalogItemsFor(stage: CatalogStage): CatalogItem[] {
  if (stage.sections) return stage.sections.flatMap(sec => sec.items);
  return stage.items ?? [];
}
