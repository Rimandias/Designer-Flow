import type { Activity } from '../../state/types';
import { InterviewWidget } from './InterviewWidget';
import { FreeformWidget } from './FreeformWidget';
import { ScriptWidget } from './ScriptWidget';
import { AnalyticsWidget } from './AnalyticsWidget';
import { HeatmapWidget } from './HeatmapWidget';
import { QuantFormWidget } from './QuantFormWidget';
import { BenchmarkWidget } from './BenchmarkWidget';
import { FrameworkCanvas } from './FrameworkCanvas';

const FRAMEWORK_CANVASES: Record<string, { intro: string; columns: string[] }> = {
  'double-diamond': {
    intro: 'Preencha cada coluna: o que você já sabe sobre o problema, hipóteses a testar, onde buscar respostas e os insights que forem surgindo.',
    columns: ['Problema', 'Hipóteses', 'Fontes de pesquisa', 'Insights'],
  },
  'lean-discovery': {
    intro: 'Registre as hipóteses a validar, o experimento mínimo para testá-las, como medir sucesso e o que aprendeu em cada rodada.',
    columns: ['Hipóteses', 'Experimentos', 'Métricas de sucesso', 'Aprendizados'],
  },
  empathize: {
    intro: 'Anote o que você observa em campo, falas literais dos usuários, dores identificadas e necessidades que emergem delas.',
    columns: ['Observações de campo', 'Citações dos usuários', 'Dores', 'Necessidades'],
  },
  'continuous-discovery': {
    intro: 'Parta do resultado que o time quer alcançar, liste oportunidades que podem levar até ele, soluções possíveis e experimentos para testá-las.',
    columns: ['Outcome desejado', 'Oportunidades', 'Soluções', 'Experimentos'],
  },
  jtbd: {
    intro: 'Descreva a situação de uso e o job — funcional, social e emocional — que o produto precisa resolver nesse contexto.',
    columns: ['Situação', 'Job funcional', 'Job social', 'Job emocional'],
  },
};

export function ActivityWidget({ activity }: { activity: Activity }) {
  switch (activity.kind) {
    case 'interview':
      return <InterviewWidget activityId={activity.id} />;
    case 'freeform':
      return <FreeformWidget activityId={activity.id} label={activity.freeformLabel ?? ''} placeholder={activity.freeformPlaceholder ?? ''} />;
    case 'script':
      return <ScriptWidget activityId={activity.id} />;
    case 'analytics':
      return <AnalyticsWidget />;
    case 'heatmap':
      return <HeatmapWidget />;
    case 'quant-form':
      return <QuantFormWidget activityId={activity.id} />;
    case 'benchmark':
      return <BenchmarkWidget activityId={activity.id} />;
    case 'double-diamond':
    case 'lean-discovery':
    case 'empathize':
    case 'continuous-discovery':
    case 'jtbd': {
      const cfg = FRAMEWORK_CANVASES[activity.kind];
      return <FrameworkCanvas activityId={activity.id} intro={cfg.intro} defaultColumns={cfg.columns} />;
    }
    default:
      return null;
  }
}
