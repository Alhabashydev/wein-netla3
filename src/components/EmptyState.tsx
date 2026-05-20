import type { ReactNode } from 'react';

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="glass-card flex flex-col items-center justify-center px-5 py-10 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.07] text-2xl">✨</div>
      <h2 className="text-xl font-black text-white">{title}</h2>
      <p className="mt-2 max-w-md text-sm font-semibold leading-7 text-white/55">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
