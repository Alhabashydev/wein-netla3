import { CalendarDays, Clock, MapPin, RefreshCw, StickyNote } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArabicButton } from '../components/ArabicButton';
import { AttendanceCard } from '../components/AttendanceCard';
import { EmptyState } from '../components/EmptyState';
import { PageShell } from '../components/PageShell';
import { ShareCard } from '../components/ShareCard';
import { SummaryCard } from '../components/SummaryCard';
import { useToast } from '../components/Toast';
import { VoteCard } from '../components/VoteCard';
import type { AttendanceStatus, Outing } from '../types';
import { formatArabicDate, formatArabicTime, outingCountdown } from '../utils/date';
import { getSavedName, saveName } from '../utils/storage';
import { cleanText, sameArabicText } from '../utils/text';
import { getWinner } from '../utils/votes';
import { addVoteOption, getOutingById, saveAttendance, saveVote, subscribeToOuting, usingSupabase } from '../services/outingsService';

export function OutingPage() {
  const { id } = useParams<{ id: string }>();
  const { showToast } = useToast();
  const [outing, setOuting] = useState<Outing | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [participantName, setParticipantName] = useState(() => (id ? getSavedName(id) : ''));

  const pageUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/outing/${id}`;
  }, [id]);

  const winningPlace = useMemo(() => (outing ? getWinner(outing.places) : null), [outing]);
  const winningTime = useMemo(() => (outing ? getWinner(outing.times) : null), [outing]);

  const loadOuting = useCallback(async (showError = true) => {
    if (!id) return;

    try {
      const nextOuting = await getOutingById(id);
      setOuting(nextOuting);
    } catch {
      if (showError) showToast('ما قدرنا نحمّل بيانات الطلعة.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [id, showToast]);

  useEffect(() => {
    setIsLoading(true);
    loadOuting(false);
  }, [loadOuting]);

  useEffect(() => {
    if (!id) return undefined;
    return subscribeToOuting(id, () => loadOuting(false));
  }, [id, loadOuting]);

  if (isLoading) {
    return (
      <PageShell>
        <div className="glass-card mx-auto max-w-md p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-black">
            <RefreshCw className="h-5 w-5 animate-spin" />
          </div>
          <h1 className="text-xl font-black text-white">جاري تحميل الطلعة</h1>
          <p className="mt-2 text-sm font-semibold text-white/50">ثواني بسيطة ونفتح الرابط.</p>
        </div>
      </PageShell>
    );
  }

  if (!outing) {
    return (
      <PageShell>
        <EmptyState
          title="الطلعة غير موجودة"
          description="يمكن الرابط غير صحيح أو البيانات غير محفوظة. جرّب إنشاء طلعة جديدة."
          action={
            <Link to="/create">
              <ArabicButton>سوّي طلعة جديدة</ArabicButton>
            </Link>
          }
        />
      </PageShell>
    );
  }

  function requireName(): string | null {
    const name = cleanText(participantName);
    if (!name) {
      showToast('اكتب اسمك أولًا.', 'error');
      return null;
    }
    if (!id) return null;
    saveName(id, name);
    setParticipantName(name);
    return name;
  }

  async function handleStatus(status: AttendanceStatus) {
    const name = requireName();
    if (!name || !id) return;

    try {
      setIsSaving(true);
      const updatedOuting = await saveAttendance(id, name, status);
      if (updatedOuting) setOuting(updatedOuting);
      showToast('تم حفظ حضورك.', 'success');
    } catch {
      showToast('ما قدرنا نحفظ حضورك.', 'error');
    } finally {
      setIsSaving(false);
    }
  }

  async function vote(category: 'places' | 'times', optionId: string) {
    const name = requireName();
    if (!name || !id) return;

    try {
      setIsSaving(true);
      const updatedOuting = await saveVote(id, category, optionId, name);
      if (updatedOuting) setOuting(updatedOuting);
      showToast('تم تسجيل التصويت.', 'success');
    } catch {
      showToast('ما قدرنا نسجل التصويت.', 'error');
    } finally {
      setIsSaving(false);
    }
  }

  async function addOption(category: 'places' | 'times', label: string) {
    const value = cleanText(label);
    if (!value) {
      showToast(category === 'places' ? 'اكتب المكان أولًا.' : 'اكتب الوقت أولًا.', 'error');
      return;
    }
    if (!id || !outing) return;

    const exists = outing[category].some((option) => sameArabicText(option.label, value));
    if (exists) {
      showToast('هذا الخيار موجود بالفعل.', 'error');
      return;
    }

    try {
      setIsSaving(true);
      const updatedOuting = await addVoteOption(id, category, value);
      if (updatedOuting) setOuting(updatedOuting);
      showToast('تمت إضافة الاقتراح.', 'success');
    } catch {
      showToast('ما قدرنا نضيف الاقتراح.', 'error');
    } finally {
      setIsSaving(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      showToast('تم نسخ الرابط', 'success');
    } catch {
      showToast('ما قدرنا ننسخ الرابط تلقائيًا.', 'error');
    }
  }

  return (
    <PageShell className="space-y-5">
      <section className="glass-card overflow-hidden p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="chip">{outing.type}</span>
              {usingSupabase() && <span className="chip">مشاركة مباشرة</span>}
            </div>
            <h1 className="text-3xl font-black text-white sm:text-4xl">{outing.name}</h1>
            <p className="mt-3 text-sm font-extrabold text-white/55">{outingCountdown(outing.date, outing.mainTime)}</p>
          </div>
          <Link to="/create">
            <ArabicButton variant="secondary">طلعة جديدة</ArabicButton>
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <InfoPill icon={MapPin} label="المدينة" value={outing.city} />
          <InfoPill icon={CalendarDays} label="التاريخ" value={formatArabicDate(outing.date)} />
          <InfoPill icon={Clock} label="الوقت" value={formatArabicTime(outing.mainTime)} />
        </div>

        {outing.notes && (
          <div className="mt-4 rounded-3xl border border-white/10 bg-black/25 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-black text-white">
              <StickyNote className="h-4 w-4" />
              ملاحظات
            </div>
            <p className="text-sm font-semibold leading-7 text-white/55">{outing.notes}</p>
          </div>
        )}

        {isSaving && <p className="mt-4 text-xs font-bold text-white/40">جاري حفظ التغيير...</p>}
      </section>

      <ShareCard url={pageUrl} onCopy={copyLink} />

      <AttendanceCard
        participantName={participantName}
        onNameChange={setParticipantName}
        participants={outing.participants}
        onSelectStatus={handleStatus}
      />

      <VoteCard
        title="وين نروح؟"
        description="اختار المكان اللي يناسبك أو اقترح مكان جديد."
        winnerLabel="الأكثر تصويتًا"
        emptyText="لا يوجد مكان فائز حتى الآن"
        inputPlaceholder="اقترح مكان"
        options={outing.places}
        winner={winningPlace}
        onVote={(optionId) => vote('places', optionId)}
        onAdd={(label) => addOption('places', label)}
      />

      <VoteCard
        title="متى نطلع؟"
        description="صوّت على أفضل وقت أو اقترح وقت ثاني."
        winnerLabel="أفضل وقت"
        emptyText="لا يوجد وقت فائز حتى الآن"
        inputPlaceholder="اقترح وقت"
        options={outing.times}
        winner={winningTime}
        onVote={(optionId) => vote('times', optionId)}
        onAdd={(label) => addOption('times', label)}
      />

      <SummaryCard outing={outing} winningPlace={winningPlace} winningTime={winningTime} />
    </PageShell>
  );
}

function InfoPill({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/25 p-4">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-black">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-xs font-bold text-white/40">{label}</p>
      <p className="mt-1 text-sm font-black text-white">{value}</p>
    </div>
  );
}
