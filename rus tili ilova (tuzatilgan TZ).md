# Rus Tilini O'rganish Ilovasi 🇷🇺 — Texnik topshiriq (v1.1, tuzatilgan)

O'zbek tilida so'zlashuvchilar uchun rus tilini o'rganish test ilovasi. iOS uslubidagi toza, zamonaviy dizayn.

> [!TIP]
> **PWA** sifatida yoziladi — Android va iOS'da ilovadek o'rnatiladi va ishlaydi. Bitta kod — ikkala platforma.

> [!NOTE]
> Bu hujjat asl TZ'ning tuzatilgan varianti. Nima o'zgargani oxiridagi **«O'zgarishlar»** bo'limida yozilgan.

> [!IMPORTANT]
> **v1.2 o'zgarishlari** (quyidagi matnga zid joyda shu ro'yxat amal qiladi):
> - AI yordamchi va AI mavzulari olib tashlandi; bosh sahifa o'rniga pastki navigatsiya (So'zlar, Gaplar, O'rgangan, Sozlamalar)
> - Tailwind CSS; iOS uslubidagi katta sarlavha; asosiy tugmalar ekran pastiga yopishgan
> - Mavzular osondan qiyinga, 1-mavzu eng tepada; mavzudagi so'z/gap soni cheklanmagan; test ishlangan mavzu qayta yopilmaydi
> - Testda so'zlardan 20 tagacha, gaplardan 15 tagacha savol, avval kam ishlanganlari; raqamlar raqam bilan yoziladi
> - "Keyingisi" tugmasi doim ko'rinadi, avtomatik o'tish yo'q; test turi faqat Sozlamalarda o'zgaradi
> - Testdan qaytganda ro'yxat avvalgi joyidan ochiladi; so'zlarning o'qilishi ko'rsatilmaydi

---

## Asosiy bo'limlar

1. **So'zlar** — kundalik hayotda eng ko'p ishlatiladigan so'zlar
2. **Gaplar** — kundalik hayotda eng ko'p ishlatiladigan gaplar
3. **O'rgangan so'zlarim** — to'liq o'zlashtirilgan so'z va gaplar
4. **AI Yordamchi** — Gemini AI: xatolar tahlili, ruscha suhbat, yangi mavzular
5. **Sozlamalar** — tema, test tili, API kaliti, zaxira nusxa

---

## Sahifalar

### 1. Bosh sahifa
- 5 ta bo'lim kartasi: **So'zlar**, **Gaplar**, **O'rgangan so'zlarim**, **AI Yordamchi**, **Sozlamalar**
- Kartalarda qisqa statistika (mavzular soni, o'rganilganlar soni)
- Yuqori burchakda Dark/Light tugmasi

### 1.1. Sozlamalar
- **Dark / Light** almashtirish
- **Test tili**: O'zbekchadan Ruschaga / Ruschadan O'zbekchaga / Aralash
- 🔑 **Gemini API kaliti**:
  - `type="password"` — matn ko'rinmaydi (••••)
  - Nusxa olish/kesish/sudrab olish va kontekst menyu bloklangan (`oncopy`, `oncut`, `ondragstart`, `oncontextmenu`)
  - Joylashtirish (paste) ruxsat etilgan; joylashtirilgan matn eski qiymat o'rniga yoziladi, bo'shliqlar olib tashlanadi
  - `localStorage`'da saqlanadi, "Kalitni o'chirish" tugmasi bor
  - Kalit **zaxira faylga yozilmaydi**
- 📤 **Eksport** — progressni JSON faylga yuklab olish (API kalitisiz)
- 📥 **Import** — JSON faylni tanlash → tasdiqlash oynasi → tekshirish → tiklash
  - Noto'g'ri fayl (JSON emas, massiv, boshqa ilovaning fayli) rad etiladi, joriy ma'lumot o'zgarmaydi
  - Yetishmayotgan maydonlar standart qiymatlar bilan to'ldiriladi
  - Joriy API kaliti saqlanib qoladi
- 🗑️ **Barcha ma'lumotlarni o'chirish** (tasdiqlash bilan)

> [!IMPORTANT]
> Ma'lumotlar brauzerning `localStorage`'ida saqlanadi. Foydalanuvchi sayt ma'lumotlarini tozalasa yoki ilovani o'chirsa — progress yo'qoladi; iOS'da o'rnatilmagan (brauzerda ochilgan) sayt ma'lumotlari uzoq vaqt kirilmasa o'chirilishi mumkin. Shuning uchun muntazam **Eksport** qilish tavsiya etiladi.

> [!WARNING]
> API kalitini yashirish faqat **ko'rinish va nusxa olishdan** himoya qiladi. Kalit qurilmada ochiq matn ko'rinishida saqlanadi va brauzer dasturchi vositalari orqali ko'rish mumkin. Shuning uchun:
> - kalitni Google AI Studio'da faqat **Generative Language API** bilan cheklang;
> - qurilmani begonalarga bermang; kalit sizib chiqsa — AI Studio'da o'chirib, yangisini yarating.

### 2. So'zlar sahifasi
- Mavzular ro'yxati, har bir mavzuda **10 ta** so'z
- So'zlar tartibi: eng ko'p ishlatiladigani birinchi (chastota bo'yicha)
- Mavzular **5 talik guruhlarga** bo'linadi (qarang: «Mavzular ochilish tizimi»)
- Mavzular **teskari tartibda**: 1-mavzu eng pastda, oxirgisi tepada; guruhlar ham teskari (eng yuqori guruh tepada)
- Har bir mavzu yonida **⭐ oxirgi test natijasi foizi**; hali test ishlanmagan bo'lsa — "Yangi" belgisi
- Yopiq guruh ustida izoh: "Ochish uchun N-guruhdagi barcha mavzularni kamida 1 marta test qiling (3/5)"
- **AI mavzulari** — alohida "🤖 AI mavzulari" bo'limi, ro'yxatning **eng tepasida**, eng yangisi birinchi; **doim ochiq**, guruh tizimiga kirmaydi

### 3. Gaplar sahifasi
- Xuddi So'zlar sahifasi kabi, har bir mavzuda **15 ta** gap

### 4. Mavzu sahifasi
- So'zlar/gaplar ro'yxati: Ruscha + O'zbekcha tarjima (+ so'zlarda lotincha o'qilishi)
- O'rganilgan elementlar yonida ⭐
- "Test boshlash" tugmasi
- AI mavzusida "Mavzuni o'chirish" tugmasi (natijalari bilan birga o'chadi)

### 5. Test sahifasi
- **Birinchi testdan oldin** til so'raladi (🔹 O'zbekchadan Ruschaga, 🔹 Ruschadan O'zbekchaga, 🔹 Aralash). Tanlov saqlanadi va **keyin qayta so'ralmaydi**. O'zgartirish — Sozlamalarda yoki test ekranidagi til belgisini bosib.
- **4 ta variant**: 1 to'g'ri, 3 noto'g'ri
  - Noto'g'ri variantlar **avval shu mavzudan**, yetmasa shu turdagi boshqa mavzulardan olinadi (so'z → so'z, gap → gap)
  - Takrorlanuvchi variantlar va to'g'ri javob bilan bir xil matnlar (katta-kichik harf, tinish belgilarini hisobga olmagan holda) chiqarib tashlanadi
- **To'g'ri javob** → yashil, ~0,7 soniyadan keyin **avtomatik** keyingisiga o'tadi
- **Noto'g'ri javob** → tanlangan variant qizil, to'g'ri javob yashil; "Keyingisi" tugmasi bosilgandan keyin o'tadi
- Oxirida natija: `8/10 to'g'ri — 80%`, xato qilingan so'zlar ro'yxati
- Natija foizi mavzu yonida ⭐ bilan saqlanadi (oxirgi urinish)
- Agar shu test bilan yangi guruh ochilsa — "🔓 Yangi guruh ochildi!" xabari

### 6. O'rgangan so'zlarim sahifasi
- So'z/gap «o'rgangan» bo'ladi, agar u **kamida 5 marta to'g'ri** topilgan VA bu to'g'ri javoblar **kamida 3 xil kunda** bo'lgan bo'lsa
- Ro'yxat ikki qismda: So'zlar va Gaplar
- **Test** (kamida 1 ta o'rganilgan element bo'lsa): test tili sozlamalardagidek, variantlar shu turdan
- Testda xato → element ro'yxatdan **olib tashlanadi** (`isLearned = false`, `correctCount = 0`, `correctDates = []`)
- Bo'sh holatda: shart tushuntiriladi va hozir o'rganish jarayonidagi elementlar soni ko'rsatiladi

### 7. AI Yordamchi 🤖
Gemini API bilan ishlaydi. **Internet talab qilinadi** (offline bo'lsa tushunarli xabar chiqadi). API kaliti bo'lmasa — Sozlamalarga yo'naltiruvchi ekran.

- Model: `gemini-flash-latest` (ishlamasa zaxira: `gemini-2.5-flash`), endpoint `v1beta/models/{model}:generateContent`
- Kalit URL'da emas, `x-goog-api-key` sarlavhasida yuboriladi
- Xatolar o'zbekcha tushuntiriladi: noto'g'ri kalit (400), ruxsat yo'q (403), limit tugadi (429), server xatosi (5xx), tarmoq xatosi

#### 7.1. Xatolar tahlili (📊)
- Kamida 1 ta test ishlangandan keyin faollashadi
- AI'ga yuboriladi: mavzular **nomi** bilan foizlar, **eng ko'p xato qilingan** so'z/gaplar (xatolar soni bo'yicha), o'rganilganlar soni
- Javob: qaysi mavzu yaxshi/qiyin, qaysi so'zlarni aralashtirayotgani va farqi, eslab qolish usullari, keyingi 3 kunlik reja

#### 7.2. Ruscha suhbat (💬)
- Boshlang'ich (A1–A2) darajaga moslashgan, qisqa javoblar
- Har bir AI javobi ostida **o'zbekcha tarjima**
- Foydalanuvchi xato qilsa — alohida "✏️" blokda to'g'ri variant va qisqa tushuntirish (o'zbekcha)
- Mavzular: tanishish, ob-havo, oila, kun tartibi va h.k.
- Javob formati JSON: `{"reply", "translation", "correction"}`
- Suhbat tarixi saqlanadi (oxirgi 40 xabar), "Suhbatni tozalash" tugmasi

#### 7.3. Yangi mavzu yaratish (📚)
- "sport" + So'zlar → **10 ta** so'z; "aeroport" + Gaplar → **15 ta** gap
- AI javobi tekshiriladi: bo'sh/takror elementlar chiqarib tashlanadi; kerakli sondan kam bo'lsa — xato va qayta urinish taklifi
- Mavzu "🤖 AI mavzulari" bo'limiga qo'shiladi va darhol test qilish mumkin

---

## O'rganish algoritmi (Spaced Repetition)

```
Har bir so'z/gap uchun:
{
  correctCount: 0,         // necha marta to'g'ri topdi
  wrongCount: 0,           // necha marta xato qildi (AI tahlili uchun)
  correctDates: [],        // to'g'ri topgan KUNLAR (takrorlanmaydi, mahalliy sana YYYY-MM-DD)
  lastCorrectDate: null,
  lastWrongDate: null,
  isLearned: false
}
```

**O'rgangan bo'lish sharti:** `correctCount >= 5` **va** `correctDates.length >= 3` (bir kunda 5 marta ishlab o'rganib bo'lmaydi).

**Qaytadan o'rganilmagan bo'lish:** o'rgangan element istalgan testda xato topilsa → `isLearned = false`, `correctCount = 0`, `correctDates = []`.

> Sana **qurilmaning mahalliy vaqti** bo'yicha olinadi (UTC emas), aks holda O'zbekistonda 00:00–05:00 oralig'idagi javoblar oldingi kunga yozilib qoladi.

---

## Mavzular ochilish tizimi

```
Asosiy mavzular 5 talik guruhlarga bo'linadi:
- 1-guruh: 1–5 mavzular — boshidan ochiq
- 2-guruh: 6–10 — 1-guruhdagi 5 mavzuning HAR BIRI kamida 1 marta test qilinganda ochiladi
- 3-guruh: 11–15 — 2-guruhdagi 5 mavzuning har biri kamida 1 marta test qilinganda ochiladi
- ... va hokazo
AI mavzulari guruhlarga kirmaydi va doim ochiq.
```

> [!IMPORTANT]
> Ochilgan guruh hech qachon qayta yopilmaydi (import qilinganda ham ochilgan guruhlar soni fayldagidek tiklanadi).

---

## Dizayn
- **iOS uslubi** — toza, minimal
- **Dark / Light** (standart: Dark)
- Light: oq/och kulrang fon, oq kartalar, ko'k accent · Dark: qora fon, to'q kulrang kartalar, ko'k accent
- Shrift: tizim shrifti `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif` (tashqi shrift yuklanmaydi → offline ham bir xil ko'rinadi)
- Yumaloq kartalar, yumshoq animatsiyalar, "multfilm" uslubi yo'q
- Telefon ekraniga moslashgan; iPhone "chelka"si uchun `viewport-fit=cover` va safe-area chekinishlari; foydalanuvchi ekranni kattalashtira oladi

---

## Texnologiyalar
- **Vue 3 + Vue Router + Vite** (asl TZ'dagi "Vanilla JS" o'rniga — loyiha shu stekda yozilgan)
- **localStorage** — barcha ma'lumotlar
- **Service Worker** — offline rejim
- **manifest.json** — o'rnatish, ikonka, splash
- Node.js **20.19+ yoki 22.12+** (Vite 8 talabi)

### Fayl tuzilmasi
```
index.html
public/  manifest.json, sw.js, favicon.svg, icons/ (192, 512)
src/
  main.js            — router, SW ro'yxatdan o'tkazish (faqat production)
  App.vue
  store.js           — holat, localStorage, spaced repetition, eksport/import
  data/words.js      — so'zlar
  data/sentences.js  — gaplar
  utils/quiz.js      — savol/variant generatsiyasi
  utils/gemini.js    — Gemini API
  components/TopicList.vue — So'zlar/Gaplar ro'yxati (umumiy)
  views/             — sahifalar
  styles/main.css
vite.config.js       — build paytida sw.js ga fayllar ro'yxati va versiya yoziladi
```

---

## PWA
- **Offline**: build paytida barcha JS/CSS fayllar ro'yxati `sw.js` ga yoziladi va **birinchi ochilishdayoq** keshlanadi
- Sahifa so'rovlari (`/words`, `/topic/...`) — avval tarmoq, offline bo'lsa keshdagi `index.html` (SPA marshrutlari offline ham ochiladi)
- Statik fayllar — avval kesh
- Har bir build yangi kesh versiyasini yaratadi, eskisi o'chiriladi
- Gemini so'rovlari (boshqa domen, POST) keshlanmaydi
- Service Worker faqat production build'da ishlaydi
- **Hosting talabi**: HTTPS va SPA fallback (barcha noma'lum yo'llar → `index.html`), aks holda `/words` sahifasini yangilashda 404 chiqadi

### O'rnatish
- **Android**: Chrome → "O'rnatish" / "Add to Home Screen"
- **iOS**: Safari → Share → "Add to Home Screen"
- O'rnatilgandan keyin to'liq ekranda, brauzer panelisiz ishlaydi

---

## Kontent

Lug'at bo'yicha talablar:
- Bitta tur ichida (so'zlar yoki gaplar) bir xil ruscha so'z/gap **ikki marta uchramasligi** kerak (aks holda testda bir xil variantlar chiqadi)
- O'zbekcha tarjimalar ham iloji boricha takrorlanmasin; ma'nosi yaqin bo'lsa izoh qo'shiladi: "Xayr! (rasmiy)" / "Xayr! (norasmiy)"
- Har bir element `id` si o'zgarmas; ma'no o'zgarsa — yangi `id` beriladi (eski progress boshqa so'zga o'tib ketmasligi uchun)

### So'zlar mavzulari (har birida 10 ta)
1. Oila (Семья) · 2. Ranglar (Цвета) · 3. Raqamlar (Числа) · 4. Ovqatlar (Еда) · 5. Hayvonlar (Животные) · 6. Kiyimlar (Одежда) · 7. Tananing qismlari (Части тела) · 8. Uy-joy (Дом) · 9. Maktab (Школа) · 10. Transport (Транспорт) · 11. Kasb-hunar (Профессии) · 12. Tabiat (Природа) · 13. Vaqt (Время) · 14. Hislar (Чувства) · 15. Kundalik fe'llar (Глаголы)

### Gaplar mavzulari (har birida 15 ta)
1. Salomlashish (Приветствие) · 2. Tanishish (Знакомство) · 3. Do'konda (В магазине) · 4. Restoranda (В ресторане) · 5. Yo'l so'rash (Спросить дорогу) · 6. Shifokorga borish (У врача) · 7. Telefon suhbati (Телефонный разговор) · 8. Ish/O'qish (Работа/Учёба) · 9. Sayohat (Путешествие) · 10. Kundalik gaplar (Повседневные фразы)

---

## Tekshirish rejasi (Verification Plan)

| # | Holat | Kutilgan natija |
|---|---|---|
| 1 | Birinchi test | Til so'raladi; ikkinchi testda so'ralmaydi |
| 2 | To'g'ri javob | Yashil, avtomatik keyingi savol |
| 3 | Noto'g'ri javob | Qizil + to'g'ri javob yashil, "Keyingisi" tugmasi |
| 4 | 4 ta variant | Takror yo'q, to'g'ri javob doim bor, variantlar shu mavzudan |
| 5 | 1-guruhdagi 5 mavzu test qilindi | 2-guruh ochiladi, "Yangi guruh ochildi" xabari |
| 6 | AI mavzusi yaratildi | Ro'yxat tepasida, ochiq; o'chirish mumkin |
| 7 | 5 to'g'ri javob 2 kunda | O'rganilmaydi |
| 8 | 5 to'g'ri javob 3 xil kunda | "O'rgangan"ga o'tadi |
| 9 | O'rganilganlar testida xato | Ro'yxatdan chiqadi, hisob 0 ga tushadi |
| 10 | Import: noto'g'ri fayl | Rad etiladi, ma'lumot o'zgarmaydi |
| 11 | Eksport fayli | API kaliti yo'q |
| 12 | Internetsiz, `/sentences` ni ochish | Sahifa ochiladi, testlar ishlaydi |
| 13 | AI: noto'g'ri kalit / internetsiz | O'zbekcha tushunarli xato |
| 14 | Dark/Light, telefon ekrani | To'g'ri ko'rinadi |

---

## O'zgarishlar (asl TZ'ga nisbatan)

**TZ'dagi qarama-qarshiliklar tuzatildi**
- "Kamida 3-4 kun oralig'ida" va "kamida 3 xil kunda" — bitta qoidaga keltirildi: **3 xil kun**
- "Vanilla JS, framework'siz" — haqiqiy stek (Vue 3 + Vite) bilan almashtirildi, fayl tuzilmasi yangilandi
- 3-guruh "2-guruh ochilgandan keyin" emas — **2-guruhdagi 5 mavzu test qilinganda** ochiladi
- "Asosiy bo'limlar"da 3 ta, Bosh sahifada 5 ta bo'lim edi — 5 taga keltirildi

**TZ'da yo'q edi, qo'shildi**
- `wrongCount` — AI "ko'p adashayotgan so'zlarni" aniqlashi uchun zarur
- AI mavzulari guruh tizimiga kirmasligi va doim ochiqligi
- Til tanlovini qayerdan o'zgartirish mumkinligi
- Variantlar qayerdan olinishi, takrorlarni chiqarib tashlash
- Gemini modeli, endpoint, xatolarni ko'rsatish, offline holat
- Import tekshiruvi, API kalitining eksportga kirmasligi
- Mahalliy sana (UTC emas)
- Hosting uchun SPA fallback talabi, Node.js versiyasi
- Lug'atda takrorlar bo'lmasligi qoidasi
- Aniq tekshirish holatlari jadvali

**Noto'g'ri va'dalar to'g'rilandi**
- "PWA o'rnatilganda kesh tozalash ta'sir qilmaydi" — to'liq to'g'ri emas, ogohlantirish yangilandi
- "API kaliti himoyalangan" — faqat ko'rinish/nusxadan himoya; haqiqiy himoya choralari yozildi
