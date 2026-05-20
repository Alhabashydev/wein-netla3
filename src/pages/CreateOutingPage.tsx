import { Plus, Trash2 } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArabicButton } from '../components/ArabicButton';
import { ArabicInput } from '../components/ArabicInput';
import { PageShell } from '../components/PageShell';
import { SectionCard } from '../components/SectionCard';
import { useToast } from '../components/Toast';
import { defaultPlaces, defaultTimes, outingTypes } from '../data/demo';
import type { Outing, OutingType } from '../types';
import { createId } from '../utils/id';
import { createOuting } from '../services/outingsService';
import { cleanText, sameArabicText } from '../utils/text';

interface FormErrors {
  name?: string;
  city?: string;
  date?: string;
  mainTime?: string;
}

export function CreateOutingPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [type, setType] = useState<OutingType>('مطعم');
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [mainTime, setMainTime] = useState('');
  const [notes, setNotes] = useState('');
  const [places, setPlaces] = useState<string[]>(defaultPlaces);
  const [times, setTimes] = useState<string[]>(defaultTimes);
  const [placeInput, setPlaceInput] = useState('');
  const [timeInput, setTimeInput] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(() => cleanText(name) && cleanText(city) && date && mainTime, [name, city, date, mainTime]);

  function validate(): boolean {
    const nextErrors: FormErrors = {};
    if (!cleanText(name)) nextErrors.name = 'اكتب اسم الطلعة.';
    if (!cleanText(city)) nextErrors.city = 'اكتب المدينة.';
    if (!date) nextErrors.date = 'اختر تاريخ الطلعة.';
    if (!mainTime) nextErrors.mainTime = 'اختر الوقت الأساسي.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function addPlace() {
    const value = cleanText(placeInput);
    if (!value) {
      showToast('اكتب اسم المكان أولًا.', 'error');
      return;
    }
    if (places.some((place) => sameArabicText(place, value))) {
      showToast('هذا المكان موجود بالفعل.', 'error');
      return;
    }
    setPlaces((current) => [...current, value]);
    setPlaceInput('');
  }

  function addTime() {
    const value = cleanText(timeInput);
    if (!value) {
      showToast('اكتب الوقت المقترح أولًا.', 'error');
      return;
    }
    if (times.some((time) => sameArabicText(time, value))) {
      showToast('هذا الوقت موجود بالفعل.', 'error');
      return;
    }
    setTimes((current) => [...current, value]);
    setTimeInput('');
  }

  function removePlace(value: string) {
    setPlaces((current) => current.filter((place) => place !== value));
  }

  function removeTime(value: string) {
    setTimes((current) => current.filter((time) => time !== value));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) {
      showToast('راجع البيانات المطلوبة.', 'error');
      return;
    }

    const outing: Outing = {
      id: createId('out_'),
      name: cleanText(name),
      type,
      city: cleanText(city),
      date,
      mainTime,
      notes: cleanText(notes),
      createdAt: new Date().toISOString(),
      participants: [],
      places: places.length ? places.map((label) => ({ id: createId('place_'), label, voters: [] })) : defaultPlaces.map((label) => ({ id: createId('place_'), label, voters: [] })),
      times: times.length ? times.map((label) => ({ id: createId('time_'), label, voters: [] })) : defaultTimes.map((label) => ({ id: createId('time_'), label, voters: [] })),
    };

    try {
      setIsSubmitting(true);
      await createOuting(outing);
      showToast('تم إنشاء رابط الطلعة.', 'success');
      navigate(`/outing/${outing.id}`);
    } catch {
      showToast('صار خطأ أثناء إنشاء الطلعة. تأكد من إعدادات قاعدة البيانات.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageShell className="mx-auto max-w-3xl">
      <div className="mb-6 text-center">
        <p className="text-sm font-extrabold text-white/45">خطوة واحدة فقط</p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">سوّي طلعة جديدة</h1>
        <p className="mt-3 text-sm font-semibold leading-7 text-white/50">اكتب التفاصيل الأساسية، وبعدها شارك الرابط مع الشباب.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <SectionCard title="تفاصيل الطلعة" description="خلّها قصيرة وواضحة.">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <ArabicInput
                label="اسم الطلعة"
                name="outingName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="مثال: طلعة الخميس"
                error={errors.name}
              />
            </div>
            <ArabicInput
              kind="select"
              label="نوع الطلعة"
              name="outingType"
              value={type}
              onChange={(event) => setType(event.target.value as OutingType)}
              options={outingTypes}
            />
            <ArabicInput
              label="المدينة"
              name="city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="مثال: الرياض"
              error={errors.city}
            />
            <ArabicInput
              label="التاريخ"
              name="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              error={errors.date}
            />
            <ArabicInput
              label="الوقت الأساسي"
              name="mainTime"
              type="time"
              value={mainTime}
              onChange={(event) => setMainTime(event.target.value)}
              error={errors.mainTime}
            />
            <div className="sm:col-span-2">
              <ArabicInput
                kind="textarea"
                label="ملاحظات"
                name="notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="مثال: التجمع عند بيت محمد"
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="اقتراحات المكان" description="أضف خيارات بسيطة عشان التصويت يكون سريع.">
          <div className="flex flex-wrap gap-2">
            {places.map((place) => (
              <span key={place} className="chip">
                {place}
                <button type="button" onClick={() => removePlace(place)} className="focus-ring rounded-full p-1 text-white/50 hover:text-white" aria-label="حذف المكان">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input className="soft-input flex-1" value={placeInput} onChange={(event) => setPlaceInput(event.target.value)} placeholder="مثال: كافيه الشباب" />
            <ArabicButton type="button" onClick={addPlace} variant="secondary">
              <Plus className="h-5 w-5" />
              إضافة مكان
            </ArabicButton>
          </div>
        </SectionCard>

        <SectionCard title="اقتراحات الوقت" description="حط أكثر من وقت وخلي الشباب يختارون.">
          <div className="flex flex-wrap gap-2">
            {times.map((time) => (
              <span key={time} className="chip">
                {time}
                <button type="button" onClick={() => removeTime(time)} className="focus-ring rounded-full p-1 text-white/50 hover:text-white" aria-label="حذف الوقت">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input className="soft-input flex-1" value={timeInput} onChange={(event) => setTimeInput(event.target.value)} placeholder="مثال: 9:00 مساءً" />
            <ArabicButton type="button" onClick={addTime} variant="secondary">
              <Plus className="h-5 w-5" />
              إضافة وقت
            </ArabicButton>
          </div>
        </SectionCard>

        <ArabicButton type="submit" full disabled={!canSubmit || isSubmitting} className="text-base">
          {isSubmitting ? 'جاري إنشاء الرابط...' : 'إنشاء رابط الطلعة'}
        </ArabicButton>
      </form>
    </PageShell>
  );
}
