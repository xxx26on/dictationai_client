import { cn } from '@/lib/utils';
import { DiffResult } from '@/types';

interface DiffDisplayProps {
  diff: DiffResult[];
  score: number;
}

export default function DiffDisplay({ diff, score }: DiffDisplayProps) {
  return (
    <div className="space-y-4">
      {/* Score */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">Kết quả</span>
        <div className={cn(
          'text-2xl font-bold',
          score >= 80 ? 'text-emerald-400' : score >= 50 ? 'text-amber-400' : 'text-rose-400'
        )}>
          {score}%
        </div>
      </div>

      {/* Diff words */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-4 leading-relaxed">
        <div className="flex flex-wrap gap-1">
          {diff.map((item, i) => (
            <span
              key={i}
              className={cn(
                'inline-flex items-center rounded px-1.5 py-0.5 text-sm font-medium transition-all',
                {
                  'bg-emerald-500/15 text-emerald-400': item.type === 'correct',
                  'bg-rose-500/15 text-rose-400 line-through': item.type === 'wrong',
                  'bg-amber-500/15 text-amber-400 italic': item.type === 'missing',
                  'bg-slate-500/15 text-slate-500 line-through': item.type === 'extra',
                }
              )}
              title={item.type === 'wrong' ? `Đúng: "${item.expected}"` : undefined}
            >
              {item.word}
              {item.type === 'wrong' && item.expected && (
                <span className="ml-1 text-xs text-emerald-400 no-underline">→ {item.expected}</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span> Đúng
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500"></span> Sai
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-500"></span> Thiếu
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-500"></span> Thừa
        </span>
      </div>
    </div>
  );
}
