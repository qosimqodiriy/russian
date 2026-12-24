# Rus Tili — o'rganish ilovasi (PWA)

O'zbek tilida so'zlashuvchilar uchun rus tilini o'rganish ilovasi: so'zlar, gaplar, testlar va "o'rgangan so'zlar" (spaced repetition). Vue 3 + Tailwind CSS 4.

## Talablar
- Node.js **20.19+** yoki **22.12+** (Vite 8 talabi)

## Ishga tushirish
```bash
npm install
npm run dev       # ishlab chiqish rejimi (Service Worker o'chiq)
npm run build     # production build → dist/
npm run preview   # build'ni lokal ko'rish (Service Worker yoqiq)
```

> Windows'da `Cannot find native binding` xatosi chiqsa (package-lock macOS'da yaratilgan bo'lsa): `node_modules` va `package-lock.json` ni o'chirib, `npm install` ni qayta ishga tushiring.

## Joylashtirish (hosting)
- Faqat **HTTPS** (PWA va Service Worker talabi)
- **SPA fallback** kerak: barcha noma'lum yo'llar `index.html` ga yo'naltirilsin
  - Netlify: `public/_redirects` → `/*  /index.html  200`
  - Vercel: `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
  - Nginx: `try_files $uri /index.html;`

## Tuzilma
```
src/store.js            holat, localStorage, spaced repetition, eksport/import
src/utils/quiz.js       test uchun savol tanlash va variantlar
src/data/               lug'at: 45 so'z mavzusi, 30 gap mavzusi (osondan qiyinga)
src/components/         NavBar (iOS sarlavha), TabBar, BottomBar, BottomDrawer, TopicList
src/views/              sahifalar
src/styles/main.css     Tailwind, ranglar (light/dark)
public/sw.js            Service Worker (build paytida fayllar ro'yxati qo'shiladi)
public/icons, splash/   PNG ikonkalar va iOS splash ekranlari
```

## So'z yoki gap qo'shish
`src/data/words.js` yoki `sentences.js` dagi mavzuga yangi qator qo'shiladi, soni cheklanmagan. `id` takrorlanmasligi va keyin o'zgarmasligi kerak (progress shu `id` bilan saqlanadi). Bitta tur ichida ruscha matn ikki marta uchramasin.

To'liq talablar (v1.2 o'zgarishlari bilan): `rus tili ilova (tuzatilgan TZ).md`.
