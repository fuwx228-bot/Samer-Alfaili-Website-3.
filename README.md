# مركز سامر الفيلي — الموقع الرسمي

موقع احترافي فاخر لمركز سامر الفيلي لخدمات العناية بالسيارات (تاهو وGMC)، مبني بـ Next.js 16 + TypeScript + Tailwind CSS v4.

الموقع بالكامل بالعربية والاتجاه RTL، وجميع الصور مضمّنة محلياً ومُحسّنة.

## التشغيل محلياً

```bash
npm install
npm run dev
```

ثم افتح http://localhost:3000

## بناء نسخة الإنتاج

```bash
npm run build
npm start
```

## الفحص

```bash
npm run lint
```

## النشر المجاني على Vercel

### الطريقة الأولى (الواجهة — الأسهل)

1. أنشئ حساباً مجانياً على https://vercel.com (البريد الإلكتروني كافٍ).
2. ارفع المشروع إلى مستودع GitHub:

   ```bash
   git init
   git add .
   git commit -m "موقع مركز سامر الفيلي"
   git branch -M main
   git remote add origin https://github.com/USERNAME/samer-alfaili-website.git
   git push -u origin main
   ```

3. في Vercel: **Add New → Project** → اختر المستودع.
4. Vercel ستكتشف Next.js تلقائياً — لا إعداد إضافي ولا متغيرات بيئة مطلوبة.
5. اضغط **Deploy** — يُنشر خلال دقيقة على رابط مجاني مثل `https://samer-alfaili-website.vercel.app`.

### الطريقة الثانية (CLI)

```bash
npm i -g vercel
vercel
```

أجب عن الأسئلة — ستحصل على رابط معاينة مجاني فوراً، ثم أنهِ بـ `vercel --prod`.

## ملاحظات بعد النشر

- الروابط في `public/robots.txt` و`src/app/sitemap.ts` و`metadataBase` (داخل
  `src/app/layout.tsx`) تشير إلى `https://samer-alfaili-center.vercel.app`
  — عوّضها بالرابط الفعلي لموقعك بعد اكتمال النشر.
- أزرار واتساب تفتح محادثة جاهزة الرسالة لكل خدمة عبر `wa.me/9647750020700`.
