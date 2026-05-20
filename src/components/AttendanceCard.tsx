import { Check, HelpCircle, X } from 'lucide-react';
import type { AttendanceStatus, Participant } from '../types';
import { ArabicButton } from './ArabicButton';
import { ArabicInput } from './ArabicInput';
import { SectionCard } from './SectionCard';

const statuses: { value: AttendanceStatus; icon: typeof Check; hint: string }[] = [
  { value: 'جاي', icon: Check, hint: 'أكيد حاضر' },
  { value: 'يمكن', icon: HelpCircle, hint: 'لسه مو متأكد' },
  { value: 'ما أقدر', icon: X, hint: 'ما يناسبني' },
];

interface AttendanceCardProps {
  participantName: string;
  onNameChange: (name: string) => void;
  participants: Participant[];
  onSelectStatus: (status: AttendanceStatus) => void;
}

export function AttendanceCard({ participantName, onNameChange, participants, onSelectStatus }: AttendanceCardProps) {
  const currentStatus = participants.find((participant) => participant.name === participantName.trim())?.status;

  return (
    <SectionCard title="بتجي؟" description="اكتب اسمك وحدد حضورك عشان يظهر في الملخص.">
      <div className="space-y-4">
        <ArabicInput
          label="اسمك"
          name="participantName"
          value={participantName}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="مثال: محمد"
          autoComplete="name"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {statuses.map((status) => {
            const Icon = status.icon;
            const active = currentStatus === status.value;
            return (
              <ArabicButton
                key={status.value}
                type="button"
                variant={active ? 'primary' : 'secondary'}
                onClick={() => onSelectStatus(status.value)}
                full
                className="min-h-16 flex-col gap-1"
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-5 w-5" />
                  {status.value}
                </span>
                <span className={`text-[11px] font-bold ${active ? 'text-black/60' : 'text-white/45'}`}>{status.hint}</span>
              </ArabicButton>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {statuses.map((status) => {
            const names = participants.filter((participant) => participant.status === status.value).map((participant) => participant.name);
            return (
              <div key={status.value} className="rounded-3xl border border-white/10 bg-black/25 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-white">{status.value}</h3>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-black">{names.length}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {names.length > 0 ? (
                    names.map((name) => <span key={name} className="chip">{name}</span>)
                  ) : (
                    <span className="text-xs font-semibold text-white/35">لا يوجد أحد هنا</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}
