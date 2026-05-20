import { Plus, Vote } from 'lucide-react';
import { useState } from 'react';
import type { VoteOption } from '../types';
import { ArabicButton } from './ArabicButton';
import { SectionCard } from './SectionCard';

interface VoteCardProps {
  title: string;
  description: string;
  winnerLabel: string;
  emptyText: string;
  inputPlaceholder: string;
  options: VoteOption[];
  winner: VoteOption | null;
  onVote: (optionId: string) => void;
  onAdd: (label: string) => void;
}

export function VoteCard({ title, description, winnerLabel, emptyText, inputPlaceholder, options, winner, onVote, onAdd }: VoteCardProps) {
  const [value, setValue] = useState('');

  function handleAdd() {
    onAdd(value);
    setValue('');
  }

  return (
    <SectionCard title={title} description={description}>
      <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm font-black text-white">
        {winner ? `${winnerLabel}: ${winner.label}` : emptyText}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <article key={option.id} className="rounded-3xl border border-white/10 bg-black/25 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-white">{option.label}</h3>
                <p className="mt-1 text-xs font-semibold text-white/45">عدد الأصوات: {option.voters.length}</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-black">{option.voters.length}</span>
            </div>

            {option.voters.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {option.voters.map((voter) => <span className="chip" key={voter}>{voter}</span>)}
              </div>
            )}

            <ArabicButton type="button" variant="secondary" full className="mt-4" onClick={() => onVote(option.id)}>
              <Vote className="h-5 w-5" />
              تصويت
            </ArabicButton>
          </article>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={inputPlaceholder}
          className="soft-input flex-1"
        />
        <ArabicButton type="button" variant="primary" onClick={handleAdd} className="sm:w-auto">
          <Plus className="h-5 w-5" />
          إضافة
        </ArabicButton>
      </div>
    </SectionCard>
  );
}
