import { RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArabicButton } from '../components/ArabicButton';
import { EmptyState } from '../components/EmptyState';
import { OutingCard } from '../components/OutingCard';
import { PageShell } from '../components/PageShell';
import { useToast } from '../components/Toast';
import { listOutings, usingSupabase } from '../services/outingsService';
import type { Outing } from '../types';

export function PreviousOutingsPage() {
  const { showToast } = useToast();
  const [outings, setOutings] = useState<Outing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const savedOutings = await listOutings();
        setOutings(savedOutings);
      } catch {
        showToast('ما قدرنا نحمّل الطلعات السابقة.', 'error');
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [showToast]);

  return (
    <PageShell className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-extrabold text-white/45">{usingSupabase() ? 'محفوظة على الرابط المشترك' : 'المحفوظة على هذا الجهاز'}</p>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">طلعاتي السابقة</h1>
          <p className="mt-3 text-sm font-semibold leading-7 text-white/50">افتح أي طلعة محفوظة وكمل التصويت عليها.</p>
        </div>
        <Link to="/create">
          <ArabicButton>سوّي طلعة جديدة</ArabicButton>
        </Link>
      </div>

      {isLoading ? (
        <div className="glass-card p-6 text-center">
          <RefreshCw className="mx-auto h-6 w-6 animate-spin text-white" />
          <p className="mt-3 text-sm font-bold text-white/50">جاري تحميل الطلعات...</p>
        </div>
      ) : outings.length === 0 ? (
        <EmptyState
          title="ما فيه طلعات محفوظة"
          description="ابدأ بإنشاء طلعة جديدة، وبعدها بتظهر هنا تلقائيًا."
          action={
            <Link to="/create">
              <ArabicButton>سوّي طلعة جديدة</ArabicButton>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {outings.map((outing) => <OutingCard key={outing.id} outing={outing} />)}
        </div>
      )}
    </PageShell>
  );
}
