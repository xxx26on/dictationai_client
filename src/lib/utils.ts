import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const LEVEL_LABELS = {
  BEGINNER: 'Cơ bản',
  INTERMEDIATE: 'Trung cấp',
  ADVANCED: 'Nâng cao',
} as const;

export const LEVEL_COLORS = {
  BEGINNER: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  INTERMEDIATE: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  ADVANCED: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
} as const;
