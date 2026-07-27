import type { StageStatus } from './types';

export interface StatusInfo {
  cls: string;
  label: string;
  border: string;
}

export function statusInfo(status: StageStatus): StatusInfo {
  if (status === 'done') return { cls: 'tag tag-accent', label: 'Concluído', border: 'var(--color-divider)' };
  if (status === 'active') return { cls: 'tag tag-outline', label: 'Em andamento', border: 'var(--color-accent)' };
  return { cls: 'tag tag-neutral', label: 'Não iniciado', border: 'var(--color-divider)' };
}
