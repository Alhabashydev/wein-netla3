# وين نطلع؟

موقع عربي بسيط لتنظيم الطلعات مع الأصدقاء برابط واحد.

## التشغيل المحلي

```bash
npm install
npm run dev
```

## تشغيل قاعدة البيانات المجانية

المشروع يدعم Supabase. بدون مفاتيح Supabase سيعمل كنسخة تجريبية تحفظ البيانات في LocalStorage على نفس الجهاز فقط.

### 1. أنشئ مشروع Supabase

- افتح Supabase وأنشئ مشروع جديد.
- ادخل على SQL Editor.
- انسخ محتوى الملف:

```text
supabase/schema.sql
```

ثم شغّله مرة واحدة.

### 2. أضف مفاتيح البيئة

انسخ الملف:

```bash
cp .env.example .env
```

ثم عدّل القيم:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

تجد القيم في Supabase من:
Project Settings → API أو Project Settings → Data API

### 3. شغّل المشروع

```bash
npm run dev
```

## ملاحظات مهمة

- لا يوجد تسجيل دخول.
- لا يوجد باكند داخل المشروع.
- كل شخص معه رابط الطلعة يستطيع فتحها والمشاركة.
- سياسات قاعدة البيانات الحالية مفتوحة لتناسب نسخة بسيطة بدون حسابات.
- مفتاح `VITE_SUPABASE_PUBLISHABLE_KEY` يظهر في المتصفح وهذا طبيعي في تطبيقات الواجهة الأمامية. لا تستخدم أبدًا `service_role` داخل React.
- قبل إطلاق مشروع حقيقي للعامة، الأفضل إضافة كود سري للرابط أو نظام حماية أبسط.

## الملفات المهمة

```text
src/lib/supabase.ts
src/services/outingsService.ts
supabase/schema.sql
.env.example
```
