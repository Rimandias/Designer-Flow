import type { AppState } from './types';
import { generateStages } from './generateStages';
import { DEFAULT_TARGET_STAGE_ID, DEFAULT_STAGE_SELECTIONS } from '../data/stageCatalog';

export const initialState: AppState = {
  screen: 'dashboard',
  activeStageId: null,
  selectedActivityId: {},
  boardMode: 'native',
  definitionTab: 'affinity',
  wizardStep: 1,
  wizardName: 'Designer Flow',
  wizardDesc: 'Pesquisa e redesenho do app bancário',
  wizardTargetStageId: DEFAULT_TARGET_STAGE_ID,
  wizardStageSelections: DEFAULT_STAGE_SELECTIONS,
  activityData: {},
  stages: generateStages(DEFAULT_TARGET_STAGE_ID, DEFAULT_STAGE_SELECTIONS),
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
