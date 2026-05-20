import { CalendarDays, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Outing } from '../types';
import { formatArabicDate } from '../utils/date';
import { ArabicButton } from './ArabicButton';

export function OutingCard({ outing }: { outing: Outing }) {
  const attendingCount = outing.participants.filter((participant) => participant.status === 'جاي').length;

  return (
    <article className="glass-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="chip mb-3">{outing.type}</span>
          <h2 className="text-xl font-black text-white">{outing.name}</h2>
        </div>
      </div>

      <div className="mt-4 grid gap-3 text-sm font-bold text-white/65">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>{outing.city}</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4" />
          <span>{formatArabicDate(outing.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          <span>الجايين: {attendingCount}</span>
        </div>
      </div>

      <Link to={`/outing/${outing.id}`} className="mt-5 block">
        <ArabicButton full>فتح الطلعة</ArabicButton>
      </Link>
    </article>
  );
}
