import { CalendarDays, Clock, MapPin, Trophy, Users } from 'lucide-react';
import type { Outing, VoteOption } from '../types';
import { formatArabicDate } from '../utils/date';
import { SectionCard } from './SectionCard';

interface SummaryCardProps {
  outing: Outing;
  winningPlace: VoteOption | null;
  winningTime: VoteOption | null;
}

export function SummaryCard({ outing, winningPlace, winningTime }: SummaryCardProps) {
  const attendingCount = outing.participants.filter((participant) => participant.status === 'جاي').length;
  const items = [
    { label: 'عدد الجايين', value: attendingCount.toString(), icon: Users },
    { label: 'أكثر مكان عليه تصويت', value: winningPlace?.label || 'لم يتم التصويت بعد', icon: Trophy },
    { label: 'أفضل وقت', value: winningTime?.label || 'لم يتم التصويت بعد', icon: Clock },
    { label: 'تاريخ الطلعة', value: formatArabicDate(outing.date), icon: CalendarDays },
    { label: 'المدينة', value: outing.city, icon: MapPin },
  ];

  return (
    <SectionCard title="ملخص الطلعة" description="نظرة سريعة على القرار الحالي.">
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-3xl border border-white/10 bg-black/25 p-4">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-black">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold text-white/45">{item.label}</p>
              <p className="mt-1 text-lg font-black text-white">{item.value}</p>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
