export type Screen =
  | 'dashboard'
  | 'map'
  | 'stage'
  | 'board'
  | 'definition'
  | 'form-builder'
  | 'form-results'
  | 'wizard';

export type StageStatus = 'done' | 'active' | 'todo';

export interface Tool {
  name: string;
  connected: boolean;
}

export type ActivityKind =
  | 'interview'
  | 'freeform'
  | 'script'
  | 'analytics'
  | 'heatmap'
  | 'quant-form'
  | 'benchmark'
  | 'double-diamond'
  | 'lean-discovery'
  | 'empathize'
  | 'continuous-discovery'
  | 'jtbd';

export interface Activity {
  id: string;
  label: string;
  done: boolean;
  desc: string;
  section?: string;
  kind?: ActivityKind;
  freeformLabel?: string;
  freeformPlaceholder?: string;
}

export type ActivityDataBag = Record<string, unknown>;

export interface StageSection {
  id: string;
  label: string;
}

export interface Stage {
  id: string;
  name: string;
  status: StageStatus;
  tools: Tool[];
  activities: Activity[];
  sections?: StageSection[];
}

export interface BoardNote {
  id: number;
  x: number;
  y: number;
  w: number;
  text: string;
  bg: string;
}

export type QuestionType = 'text' | 'choice' | 'rating';

export interface QuestionOption {
  id: string;
  value: string;
}

export interface FormQuestion {
  id: string;
  type: QuestionType;
  label: string;
  options: QuestionOption[];
}

export interface Insight {
  id: string;
  text: string;
  checked: boolean;
}

export interface Note {
  id: string;
  text: string;
}

export interface Group {
  id: string;
  title: string;
  notes: Note[];
}

export interface JourneyPhase {
  id: string;
  title: string;
  actions: string;
  emotion: string;
  painPoints: string;
  opportunities: string;
}

export interface Framework {
  id: string;
  label: string;
  checked: boolean;
}

export type BoardMode = 'native' | 'miro';
export type DefinitionTab = 'affinity' | 'empathy' | 'journey';

export interface Collaborator {
  id: string;
  name: string;
  role: string;
}

export interface AppState {
  screen: Screen;
  activeStageId: string | null;
  selectedActivityId: Record<string, string>;
  boardMode: BoardMode;
  definitionTab: DefinitionTab;
  wizardStep: number;
  wizardName: string;
  wizardDesc: string;
  wizardCollaborators: Collaborator[];
  frameworks: Framework[];
  stages: Stage[];
  activityData: Record<string, ActivityDataBag>;
  boardNotes: BoardNote[];
  formQuestions: FormQuestion[];
  insights: Insight[];
  affinityGroups: Group[];
  empathyGroups: Group[];
  journeyPhases: JourneyPhase[];
}
