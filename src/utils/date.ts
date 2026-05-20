import { pluralDay } from './text';

export function formatArabicDate(date: string): string {
  if (!date) return 'غير محدد';
  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat('ar', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export function formatArabicTime(time: string): string {
  if (!time) return 'غير محدد';
  if (time.includes('صباح') || time.includes('مساء')) return time;
  const [hourRaw, minuteRaw] = time.split(':');
  const hour = Number(hourRaw);
  const minute = Number(minuteRaw || '0');
  if (Number.isNaN(hour) || Number.isNaN(minute)) return time;
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return new Intl.DateTimeFormat('ar', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function outingCountdown(date: string, time: string): string {
  if (!date) return 'موعد الطلعة غير محدد';
  const timeMatch = time?.match(/^(\d{2}:\d{2})(?::\d{2})?$/);
  const safeTime = timeMatch ? timeMatch[1] : '20:00';
  const target = new Date(`${date}T${safeTime}:00`);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (Number.isNaN(target.getTime())) return 'موعد الطلعة غير واضح';
  if (diff <= 0) return 'الطلعة اليوم أو انتهت';

  const minutes = Math.ceil(diff / (1000 * 60));
  const hours = Math.ceil(diff / (1000 * 60 * 60));
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (minutes < 60) return `باقي على الطلعة: ${minutes} دقيقة`;
  if (hours < 24) return `باقي على الطلعة: ${hours} ساعة`;
  return `باقي على الطلعة: ${pluralDay(days)}`;
}
