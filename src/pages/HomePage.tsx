import { motion } from 'framer-motion';
import { CalendarCheck, Copy, MapPin, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArabicButton } from '../components/ArabicButton';
import { PageShell } from '../components/PageShell';

const features = [
  {
    title: 'حدد الحضور',
    description: 'كل واحد يدخل اسمه ويختار إذا بيجي أو لا.',
    icon: UsersRound,
  },
  {
    title: 'صوّتوا على المكان',
    description: 'اقترحوا أماكن واختاروا الأفضل بالتصويت.',
    icon: MapPin,
  },
  {
    title: 'شارك الرابط',
    description: 'انسخ الرابط أو ارسله مباشرة في واتساب.',
    icon: Copy,
  },
];

export function HomePage() {
  return (
    <PageShell className="space-y-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] px-5 py-12 text-center shadow-soft backdrop-blur-xl sm:px-8 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_35%)]" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-black shadow-glow"
          >
            <CalendarCheck className="h-8 w-8" />
          </motion.div>

          <p className="mb-3 text-sm font-extrabold text-white/55">وين نطلع؟</p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">نظم طلعتكم برابط واحد</h1>
          <p className="mx-auto mt-5 max-w-xl text-base font-semibold leading-8 text-white/60 sm:text-lg">
            حددوا الحضور، صوّتوا على المكان والوقت، وخلّوا التنسيق أسهل.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/create" className="w-full sm:w-auto">
              <ArabicButton full className="px-8 text-base">
                سوّي طلعة جديدة
              </ArabicButton>
            </Link>
          </div>
          <p className="mt-4 text-sm font-bold text-white/40">بدون تسجيل دخول، بدون تعقيد.</p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.06 }}
              whileHover={{ y: -3 }}
              className="glass-card p-5"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-black text-white">{feature.title}</h2>
              <p className="mt-2 text-sm font-semibold leading-7 text-white/50">{feature.description}</p>
            </motion.article>
          );
        })}
      </section>
    </PageShell>
  );
}
