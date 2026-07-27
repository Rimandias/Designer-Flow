import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { initialState } from './initialState';
import type { AppState, Collaborator, DefinitionTab, Group } from './types';
import { catalogItemsFor, findCatalogStage } from '../data/stageCatalog';
import { buildStage, generateStages, pickableCatalogStages } from './generateStages';

interface AppActions {
  goDashboard: () => void;
  goMap: () => void;
  startWizard: () => void;
  openStage: (id: string) => void;
  backToDiscovery: () => void;
  goFormBuilder: () => void;
  goFormResults: () => void;
  openDoubleDiamond: () => void;
  backToStage: () => void;

  selectActivity: (stageId: string, actId: string) => void;
  toggleActivity: (stageId: string, actId: string) => void;
  toggleTool: (stageId: string, toolName: string) => void;
  updateActivityField: (activityId: string, field: string, value: unknown) => void;
  addCollaborator: (stageId: string, name: string, role?: string) => void;
  removeCollaborator: (stageId: string, collaboratorId: string) => void;
  addStage: (catalogStageId: string) => void;
  addActivityFromCatalog: (stageId: string, itemId: string) => void;

  onNameChange: (value: string) => void;
  onDescChange: (value: string) => void;
  setWizardTarget: (stageId: string) => void;
  toggleStageSelection: (catalogStageId: string, itemId: string) => void;
  wizardNext: () => void;
  wizardBack: () => void;
  wizardFinish: () => void;

  setNative: () => void;
  setMiro: () => void;
  setCanvasRef: (el: HTMLDivElement | null) => void;
  addNote: () => void;
  addCard: () => void;
  onNoteDown: (id: number, e: React.PointerEvent) => void;
  onCanvasMove: (e: React.PointerEvent) => void;
  onCanvasUp: () => void;
  onNoteBlur: (id: number, e: React.FocusEvent<HTMLDivElement>) => void;

  addTextQuestion: () => void;
  addChoiceQuestion: () => void;
  addRatingQuestion: () => void;
  updateQuestionLabel: (qId: string, value: string) => void;
  deleteQuestion: (qId: string) => void;
  addOption: (qId: string) => void;
  updateOption: (qId: string, oId: string, value: string) => void;
  deleteOption: (qId: string, oId: string) => void;

  toggleInsight: (id: string) => void;
  sendInsights: () => void;

  setTabAffinity: () => void;
  setTabEmpathy: () => void;
  setTabJourney: () => void;
  addGroup: () => void;
  updateGroupTitle: (groupId: string, value: string) => void;
  deleteGroup: (groupId: string) => void;
  addGroupNote: (groupId: string) => void;
  updateNoteText: (groupId: string, noteId: string, value: string) => void;
  deleteNote: (groupId: string, noteId: string) => void;

  addPhase: () => void;
  deletePhase: (id: string) => void;
  updatePhaseField: (id: string, field: 'title' | 'actions' | 'emotion' | 'painPoints' | 'opportunities', value: string) => void;
}

const AppStateStateContext = createContext<AppState | null>(null);
const AppStateActionsContext = createContext<AppActions | null>(null);

function groupsKeyForTab(tab: DefinitionTab): 'affinityGroups' | 'empathyGroups' {
  return tab === 'empathy' ? 'empathyGroups' : 'affinityGroups';
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const canvasEl = useRef<HTMLDivElement | null>(null);
  const dragId = useRef<number | null>(null);
  const dragDX = useRef(0);
  const dragDY = useRef(0);

  const goDashboard = useCallback(() => setState(s => ({ ...s, screen: 'dashboard' })), []);
  const goMap = useCallback(() => setState(s => ({ ...s, screen: 'map' })), []);
  const startWizard = useCallback(() => setState(s => ({ ...s, screen: 'wizard', wizardStep: 1 })), []);

  const openStage = useCallback((id: string) => {
    if (id === 'ideation') { setState(s => ({ ...s, screen: 'board', activeStageId: id })); return; }
    if (id === 'definition') { setState(s => ({ ...s, screen: 'definition', activeStageId: id })); return; }
    setState(s => {
      const stage = s.stages.find(st => st.id === id)!;
      const first = stage.activities.find(a => !a.done) || stage.activities[0];
      return {
        ...s,
        screen: 'stage',
        activeStageId: id,
        selectedActivityId: first ? { ...s.selectedActivityId, [id]: first.id } : s.selectedActivityId,
      };
    });
  }, []);

  const backToDiscovery = useCallback(() => setState(s => ({ ...s, screen: 'stage', activeStageId: 'discovery' })), []);
  const goFormBuilder = useCallback(() => setState(s => ({ ...s, screen: 'form-builder', activeStageId: 'discovery' })), []);
  const goFormResults = useCallback(() => setState(s => ({ ...s, screen: 'form-results', activeStageId: 'discovery' })), []);
  const openDoubleDiamond = useCallback(() => setState(s => ({ ...s, screen: 'double-diamond' })), []);
  const backToStage = useCallback(() => setState(s => ({ ...s, screen: 'stage' })), []);

  const selectActivity = useCallback((stageId: string, actId: string) => {
    setState(s => ({ ...s, selectedActivityId: { ...s.selectedActivityId, [stageId]: actId } }));
  }, []);
  const toggleActivity = useCallback((stageId: string, actId: string) => {
    setState(s => ({
      ...s,
      stages: s.stages.map(st => st.id !== stageId ? st : { ...st, activities: st.activities.map(a => a.id === actId ? { ...a, done: !a.done } : a) }),
    }));
  }, []);
  const toggleTool = useCallback((stageId: string, toolName: string) => {
    setState(s => ({
      ...s,
      stages: s.stages.map(st => st.id !== stageId ? st : { ...st, tools: st.tools.map(t => t.name === toolName ? { ...t, connected: !t.connected } : t) }),
    }));
  }, []);
  const updateActivityField = useCallback((activityId: string, field: string, value: unknown) => {
    setState(s => ({
      ...s,
      activityData: { ...s.activityData, [activityId]: { ...(s.activityData[activityId] ?? {}), [field]: value } },
    }));
  }, []);
  const addCollaborator = useCallback((stageId: string, name: string, role: string = 'Colaborador') => {
    setState(s => ({
      ...s,
      stages: s.stages.map(st => st.id !== stageId ? st : { ...st, collaborators: [...st.collaborators, { id: 'c' + Date.now(), name, role } as Collaborator] }),
    }));
  }, []);
  const removeCollaborator = useCallback((stageId: string, collaboratorId: string) => {
    setState(s => ({
      ...s,
      stages: s.stages.map(st => st.id !== stageId ? st : { ...st, collaborators: st.collaborators.filter(c => c.id !== collaboratorId) }),
    }));
  }, []);
  const addStage = useCallback((catalogStageId: string) => {
    setState(s => {
      if (s.stages.some(st => st.id === catalogStageId)) return s;
      const catalogStage = findCatalogStage(catalogStageId);
      if (!catalogStage) return s;
      return { ...s, stages: [...s.stages, buildStage(catalogStage, {}, 'todo')] };
    });
  }, []);
  const addActivityFromCatalog = useCallback((stageId: string, itemId: string) => {
    setState(s => {
      const catalogStage = findCatalogStage(stageId);
      if (!catalogStage) return s;
      const item = catalogItemsFor(catalogStage).find(it => it.id === itemId);
      if (!item) return s;
      const section = catalogStage.sections?.find(sec => sec.items.some(it => it.id === itemId))?.id;
      return {
        ...s,
        stages: s.stages.map(st => st.id !== stageId ? st : {
          ...st,
          activities: [...st.activities, { id: item.id, label: item.label, done: false, desc: item.desc, section, kind: item.kind }],
        }),
      };
    });
  }, []);

  const onNameChange = useCallback((value: string) => setState(s => ({ ...s, wizardName: value })), []);
  const onDescChange = useCallback((value: string) => setState(s => ({ ...s, wizardDesc: value })), []);
  const setWizardTarget = useCallback((stageId: string) => setState(s => ({ ...s, wizardTargetStageId: stageId })), []);
  const toggleStageSelection = useCallback((catalogStageId: string, itemId: string) => {
    setState(s => {
      const current = s.wizardStageSelections[catalogStageId] ?? [];
      const next = current.includes(itemId) ? current.filter(id => id !== itemId) : [...current, itemId];
      return { ...s, wizardStageSelections: { ...s.wizardStageSelections, [catalogStageId]: next } };
    });
  }, []);
  const wizardNext = useCallback(() => setState(s => {
    const maxStep = 1 + pickableCatalogStages(s.wizardTargetStageId).length + 1;
    return { ...s, wizardStep: Math.min(maxStep, s.wizardStep + 1) };
  }), []);
  const wizardBack = useCallback(() => setState(s => ({ ...s, wizardStep: Math.max(1, s.wizardStep - 1) })), []);
  const wizardFinish = useCallback(() => setState(s => ({
    ...s,
    screen: 'map',
    activeStageId: null,
    stages: generateStages(s.wizardTargetStageId, s.wizardStageSelections),
  })), []);

  const setNative = useCallback(() => setState(s => ({ ...s, boardMode: 'native' })), []);
  const setMiro = useCallback(() => setState(s => ({ ...s, boardMode: 'miro' })), []);
  const setCanvasRef = useCallback((el: HTMLDivElement | null) => { canvasEl.current = el; }, []);

  const addNote = useCallback(() => {
    setState(s => ({ ...s, boardNotes: [...s.boardNotes, { id: Date.now(), x: 60 + Math.random() * 260, y: 40 + Math.random() * 180, w: 150, text: 'Nova ideia', bg: 'var(--color-accent-100)' }] }));
  }, []);
  const addCard = useCallback(() => {
    setState(s => ({ ...s, boardNotes: [...s.boardNotes, { id: Date.now(), x: 60 + Math.random() * 260, y: 40 + Math.random() * 180, w: 200, text: 'Novo card', bg: 'var(--color-neutral-200)' }] }));
  }, []);
  const onNoteDown = useCallback((id: number, e: React.PointerEvent) => {
    if (!canvasEl.current) return;
    setState(s => {
      const note = s.boardNotes.find(n => n.id === id);
      if (!note) return s;
      const rect = canvasEl.current!.getBoundingClientRect();
      dragId.current = id;
      dragDX.current = e.clientX - rect.left - note.x;
      dragDY.current = e.clientY - rect.top - note.y;
      return s;
    });
  }, []);
  const onCanvasMove = useCallback((e: React.PointerEvent) => {
    if (dragId.current == null || !canvasEl.current) return;
    const rect = canvasEl.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width - 100, e.clientX - rect.left - dragDX.current));
    const y = Math.max(0, Math.min(rect.height - 40, e.clientY - rect.top - dragDY.current));
    setState(s => ({ ...s, boardNotes: s.boardNotes.map(n => n.id === dragId.current ? { ...n, x, y } : n) }));
  }, []);
  const onCanvasUp = useCallback(() => { dragId.current = null; }, []);
  const onNoteBlur = useCallback((id: number, e: React.FocusEvent<HTMLDivElement>) => {
    const text = e.target.innerText;
    setState(s => ({ ...s, boardNotes: s.boardNotes.map(n => n.id === id ? { ...n, text } : n) }));
  }, []);

  const addTextQuestion = useCallback(() => {
    setState(s => ({ ...s, formQuestions: [...s.formQuestions, { id: 'q' + Date.now(), type: 'text', label: 'Nova pergunta aberta', options: [] }] }));
  }, []);
  const addChoiceQuestion = useCallback(() => {
    setState(s => ({ ...s, formQuestions: [...s.formQuestions, { id: 'q' + Date.now(), type: 'choice', label: 'Nova pergunta de múltipla escolha', options: [{ id: 'o' + Date.now(), value: 'Opção 1' }] }] }));
  }, []);
  const addRatingQuestion = useCallback(() => {
    setState(s => ({ ...s, formQuestions: [...s.formQuestions, { id: 'q' + Date.now(), type: 'rating', label: 'Nova pergunta de escala', options: [] }] }));
  }, []);
  const updateQuestionLabel = useCallback((qId: string, value: string) => {
    setState(s => ({ ...s, formQuestions: s.formQuestions.map(q => q.id === qId ? { ...q, label: value } : q) }));
  }, []);
  const deleteQuestion = useCallback((qId: string) => {
    setState(s => ({ ...s, formQuestions: s.formQuestions.filter(q => q.id !== qId) }));
  }, []);
  const addOption = useCallback((qId: string) => {
    setState(s => ({ ...s, formQuestions: s.formQuestions.map(q => q.id === qId ? { ...q, options: [...q.options, { id: 'o' + Date.now(), value: 'Nova opção' }] } : q) }));
  }, []);
  const updateOption = useCallback((qId: string, oId: string, value: string) => {
    setState(s => ({ ...s, formQuestions: s.formQuestions.map(q => q.id !== qId ? q : { ...q, options: q.options.map(o => o.id === oId ? { ...o, value } : o) }) }));
  }, []);
  const deleteOption = useCallback((qId: string, oId: string) => {
    setState(s => ({ ...s, formQuestions: s.formQuestions.map(q => q.id !== qId ? q : { ...q, options: q.options.filter(o => o.id !== oId) }) }));
  }, []);

  const toggleInsight = useCallback((id: string) => {
    setState(s => ({ ...s, insights: s.insights.map(i => i.id === id ? { ...i, checked: !i.checked } : i) }));
  }, []);
  const sendInsights = useCallback(() => {
    setState(s => {
      const selected = s.insights.filter(i => i.checked);
      if (!selected.length) return s;
      let groups = s.affinityGroups;
      let target = groups.find(g => g.title === 'Da pesquisa');
      if (!target) { target = { id: 'g' + Date.now(), title: 'Da pesquisa', notes: [] }; groups = [...groups, target]; }
      const newNotes = [...target.notes, ...selected.map((sel, i) => ({ id: 'n' + Date.now() + i, text: sel.text }))];
      groups = groups.map(g => g.id === target!.id ? { ...g, notes: newNotes } : g);
      return {
        ...s,
        affinityGroups: groups,
        screen: 'definition',
        activeStageId: 'definition',
        definitionTab: 'affinity',
        insights: s.insights.map(i => ({ ...i, checked: false })),
      };
    });
  }, []);

  const setTabAffinity = useCallback(() => setState(s => ({ ...s, definitionTab: 'affinity' })), []);
  const setTabEmpathy = useCallback(() => setState(s => ({ ...s, definitionTab: 'empathy' })), []);
  const setTabJourney = useCallback(() => setState(s => ({ ...s, definitionTab: 'journey' })), []);

  const addGroup = useCallback(() => {
    setState(s => {
      const key = groupsKeyForTab(s.definitionTab);
      const groups: Group[] = [...s[key], { id: 'g' + Date.now(), title: 'Novo grupo', notes: [] }];
      return { ...s, [key]: groups };
    });
  }, []);
  const updateGroupTitle = useCallback((groupId: string, value: string) => {
    setState(s => {
      const key = groupsKeyForTab(s.definitionTab);
      return { ...s, [key]: s[key].map(g => g.id === groupId ? { ...g, title: value } : g) };
    });
  }, []);
  const deleteGroup = useCallback((groupId: string) => {
    setState(s => {
      const key = groupsKeyForTab(s.definitionTab);
      return { ...s, [key]: s[key].filter(g => g.id !== groupId) };
    });
  }, []);
  const addGroupNote = useCallback((groupId: string) => {
    setState(s => {
      const key = groupsKeyForTab(s.definitionTab);
      return { ...s, [key]: s[key].map(g => g.id === groupId ? { ...g, notes: [...g.notes, { id: 'n' + Date.now(), text: 'Nova nota' }] } : g) };
    });
  }, []);
  const updateNoteText = useCallback((groupId: string, noteId: string, value: string) => {
    setState(s => {
      const key = groupsKeyForTab(s.definitionTab);
      return { ...s, [key]: s[key].map(g => g.id !== groupId ? g : { ...g, notes: g.notes.map(n => n.id === noteId ? { ...n, text: value } : n) }) };
    });
  }, []);
  const deleteNote = useCallback((groupId: string, noteId: string) => {
    setState(s => {
      const key = groupsKeyForTab(s.definitionTab);
      return { ...s, [key]: s[key].map(g => g.id !== groupId ? g : { ...g, notes: g.notes.filter(n => n.id !== noteId) }) };
    });
  }, []);

  const addPhase = useCallback(() => {
    setState(s => ({ ...s, journeyPhases: [...s.journeyPhases, { id: 'p' + Date.now(), title: 'Nova fase', actions: '', emotion: '', painPoints: '', opportunities: '' }] }));
  }, []);
  const deletePhase = useCallback((id: string) => {
    setState(s => ({ ...s, journeyPhases: s.journeyPhases.filter(p => p.id !== id) }));
  }, []);
  const updatePhaseField = useCallback((id: string, field: 'title' | 'actions' | 'emotion' | 'painPoints' | 'opportunities', value: string) => {
    setState(s => ({ ...s, journeyPhases: s.journeyPhases.map(p => p.id === id ? { ...p, [field]: value } : p) }));
  }, []);

  const actions: AppActions = {
    goDashboard, goMap, startWizard, openStage, backToDiscovery, goFormBuilder, goFormResults, openDoubleDiamond, backToStage,
    selectActivity, toggleActivity, toggleTool, updateActivityField,
    addCollaborator, removeCollaborator, addStage, addActivityFromCatalog,
    onNameChange, onDescChange, setWizardTarget, toggleStageSelection, wizardNext, wizardBack, wizardFinish,
    setNative, setMiro, setCanvasRef, addNote, addCard, onNoteDown, onCanvasMove, onCanvasUp, onNoteBlur,
    addTextQuestion, addChoiceQuestion, addRatingQuestion, updateQuestionLabel, deleteQuestion, addOption, updateOption, deleteOption,
    toggleInsight, sendInsights,
    setTabAffinity, setTabEmpathy, setTabJourney, addGroup, updateGroupTitle, deleteGroup, addGroupNote, updateNoteText, deleteNote,
    addPhase, deletePhase, updatePhaseField,
  };

  return (
    <AppStateStateContext.Provider value={state}>
      <AppStateActionsContext.Provider value={actions}>
        {children}
      </AppStateActionsContext.Provider>
    </AppStateStateContext.Provider>
  );
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}

export function useAppActions(): AppActions {
  const ctx = useContext(AppStateActionsContext);
  if (!ctx) throw new Error('useAppActions must be used within AppStateProvider');
  return ctx;
}
