import { Copy, Send } from 'lucide-react';
import { ArabicButton } from './ArabicButton';
import { SectionCard } from './SectionCard';
import { usingSupabase } from '../services/outingsService';

interface ShareCardProps {
  url: string;
  onCopy: () => void;
}

export function ShareCard({ url, onCopy }: ShareCardProps) {
  const message = `حياكم في الطلعة 👋 رابط التنظيم: ${url}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <SectionCard title="شارك الرابط" description="انسخ الرابط أو ارسله في واتساب عشان الشباب يصوتون بسهولة.">
      <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-right text-xs font-semibold leading-6 text-white/50 break-all">
        {url}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ArabicButton onClick={onCopy} full>
          <Copy className="h-5 w-5" />
          نسخ الرابط
        </ArabicButton>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          <ArabicButton variant="secondary" full>
            <Send className="h-5 w-5" />
            مشاركة واتساب
          </ArabicButton>
        </a>
      </div>
      <p className="mt-3 text-xs font-semibold leading-6 text-white/40">{usingSupabase() ? 'أي شخص معه الرابط يقدر يفتح الطلعة ويشارك.' : 'ملاحظة: بدون إعداد قاعدة البيانات، البيانات تحفظ على نفس الجهاز فقط.'}</p>
    </SectionCard>
  );
}
