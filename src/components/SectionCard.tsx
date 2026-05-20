import type { ReactNode } from 'react';

export function SectionCard({ title, description, children, action }: { title: string; description?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="glass-card p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white">{title}</h2>
          {description && <p className="mt-1 text-sm font-semibold leading-6 text-white/50">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
