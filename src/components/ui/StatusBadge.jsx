import { CheckCircle2, Clock3 } from 'lucide-react';

export default function StatusBadge({ status }) {
  const isCompleted = status === 'Completed';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
        isCompleted
          ? 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
          : 'border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
      }`}
    >
      {isCompleted ? (
        <CheckCircle2 className="h-3 w-3" />
      ) : (
        <Clock3 className="h-3 w-3" />
      )}
      {status}
    </span>
  );
}
