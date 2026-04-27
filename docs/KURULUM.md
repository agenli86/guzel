# Quvars Beauty Studio — Kurulum Rehberi

## 1️⃣ SUPABASE KURULUMU (5 dakika)

### a) SQL'i çalıştır
1. https://supabase.com → Senin verdiğin proje (`ywlssusipfqhsbfrxvzd`)
2. Sol menü → **SQL Editor** → New Query
3. `sql/komple-sql.sql` içeriğini kopyala-yapıştır
4. **Run** bas
5. Hata yoksa: 15 tablo + RLS + index + seed data hazır

### b) Storage bucket oluştur
1. Sol menü → **Storage** → **New bucket**
2. Name: `img` — **Public bucket**: ✅ açık
3. Create

### c) Admin kullanıcı oluştur
1. Sol menü → **Authentication** → **Users** → **Add user** → **Create new user**
2. Email: `admin@admin.com`
3. Password: `ea11rt55`
4. Auto Confirm User: ✅ açık
5. Create user

> Not: Storage policy SQL'de hazır, ama önce bucket'ı oluşturmazsan policy hata verir.
> Eğer SQL'de `storage.objects` policy hatası alırsan: önce bucket'ı yarat, sonra SQL'in son 4 satırını tek başına çalıştır.

---

## 2️⃣ YEREL KURULUM

```bash
cd quvars
npm install
npm run dev
```

`http://localhost:3000` aç → ana sayfa hazır.
Henüz **logo yüklenmediği için** Hero'da "Quvars" yazılı yedek görünür. Logo'yu admin'den yüklediğin anda gerçek logo gözükecek.

---

## 3️⃣ İLK GİRİŞ + LOGO YÜKLEME

> ⚠️ Admin panel sayfaları **bir sonraki adımda** geliyor. Şimdilik geçici olarak Supabase'in kendi paneli üzerinden:

1. **Logo yüklemek için**:
   - Supabase → Storage → `img` bucket → Upload → `logo.png`
   - Yüklenen dosyaya tıkla → **Get URL** → URL'yi kopyala
   - SQL Editor → şu komutu çalıştır:
     ```sql
     UPDATE site_settings SET value = 'YAPIŞTIRDIĞIN_URL' WHERE key = 'logo_url';
     UPDATE site_settings SET value = 'YAPIŞTIRDIĞIN_URL' WHERE key = 'logo_footer_url';
     ```
   - Sayfayı yenile, logo Hero'da ve Header'da görünür.

(Admin paneli geldiğinde bu işlemler tek tıkla yapılacak.)

---

## 4️⃣ VERCEL DEPLOY

```bash
git init
git add .
git commit -m "init: quvars beauty studio"
git remote add origin git@github.com:KULLANICI/quvars.git
git push -u origin main
```

Sonra Vercel'de:
1. Import Project → GitHub repo seç
2. **Environment Variables** ekle (`.env.local` içindekilerin aynısı):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (`https://quvarsbeauty.com`)
   - `NEXT_PUBLIC_SITE_NAME` (`Quvars Beauty Studio`)
   - `CRON_SECRET` (rastgele bir string — Instagram cron için)
3. Deploy

---

## 5️⃣ INSTAGRAM AKIŞI (İki Seçenek)

**ÖNEMLİ:** Instagram Basic Display API Aralık 2024'te kapatıldı. Artık sadece **Business/Creator hesap + Facebook Page bağlantısı + Meta App review** ile resmi entegrasyon yapılabiliyor.

### Seçenek A — Manuel Mod (önerilen, 2 dakika)
Admin panelinden `Instagram Posts` tablosuna manuel post ekle:
- Image URL (Supabase'e yüklediğin görsel)
- Caption (kısa açıklama)
- Permalink (instagram post linki)

Site bunları otomatik karusel/grid olarak gösterir. Müşteri postunu yenilediğinde elle eklersin (haftada 5 dk işin var).

### Seçenek B — Otomatik Graph API (1-2 hafta hazırlık)
1. Müşterinin Instagram'ı **Business** veya **Creator** hesaba çevrilmeli
2. Müşterinin Facebook Page'i olmalı, Instagram'ı bağlanmalı
3. Meta for Developers → App oluştur → Instagram Graph API → App Review
4. Onaylandığında **long-lived access token** üret
5. SQL: `UPDATE site_settings SET value='TOKEN' WHERE key='instagram_access_token';`
6. SQL: `UPDATE site_settings SET value='IG_BUSINESS_ID' WHERE key='instagram_business_id';`
7. Vercel cron 6 saatte bir otomatik fetch eder (cron route bir sonraki mesajda)

---

## 6️⃣ GOOGLE YORUMLARI

İşletmenin Google Place ID'si: `0x152b137e46e4ac01:0x8175bddde6f08bc1` — ama bu Google'ın iç ID formatı, Places API için **standart Place ID** lazım.

Standart Place ID bulmak için: https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder
- "Quvars Beauty Studio Kayseri" ara → Place ID'yi kopyala
- SQL: `UPDATE site_settings SET value='ChIJ...' WHERE key='google_reviews_place_id';`

> Google reviews live API kullanmak Places API key + günlük quota gerektirir. Pratik alternatif: yorumları manuel olarak `testimonials` tablosuna ekleyip `source='google'` işaretle (Hero'da zaten 91 yorum/4.8 puan görünüyor).

---

## 7️⃣ SİTE HIZ OPTİMİZASYONU (PageSpeed)

Halihazırda yapılan optimizasyonlar:
- ✅ `next/font/google` (CSS @import yerine — FOUT yok, CLS düşük)
- ✅ `next/image` + AVIF/WebP otomatik
- ✅ Gradient ve blur'lar CSS ile (resim değil)
- ✅ Settings 60 saniye cache
- ✅ Anasayfa `revalidate=60` (force-dynamic değil)
- ✅ Critical CSS inline (Tailwind JIT)
- ✅ Lucide tree-shakeable iconlar

Vercel deploy sonrası kontrol et: https://pagespeed.web.dev/?url=https://quvarsbeauty.com

---

## 8️⃣ EKLENECEK BÖLÜMLER (sonraki mesajda)

Bu pakette başlangıç var. Sonraki adımda gelecek:
- [ ] **Admin panel** (16 modül CRUD, WYSIWYG, image upload, login)
- [ ] **ServicesGrid** anasayfa hizmetler bölümü + `/hizmetler` sayfası + detay
- [ ] **SpecialistsSection** anasayfa uzman kartları + `/uzmanlar` sayfası
- [ ] **CampaignBanner** kampanya/promosyon banner'ı
- [ ] **GallerySection** öncesi-sonrası kayan galeri + `/galeri`
- [ ] **BlogSection** + `/blog` + `/blog/[slug]` (zarif header tasarımı)
- [ ] **TestimonialsCarousel** kayan yorumlar
- [ ] **InstagramFeed** + cron route + Graph API entegrasyonu
- [ ] **FaqSection** + FAQPage Schema.org
- [ ] **MapSection** Google Maps embed
- [ ] **`/randevu`** form + `appointment_requests` insert + WhatsApp redirect
- [ ] **`/iletisim`** form + harita
- [ ] **`/hakkimizda`**
- [ ] **sitemap.xml + robots.txt**
- [ ] **middleware.ts** (admin route koruması)

---

## DOSYA YAPISI

```
quvars/
├── sql/komple-sql.sql          ← Supabase'de çalıştır
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── .env.local                  ← Senin Supabase key'lerin
├── .gitignore
└── src/
    ├── app/
    │   ├── layout.tsx          ← Root layout, fontlar, global meta
    │   ├── page.tsx            ← Anasayfa
    │   └── globals.css         ← Tailwind + custom utilities
    ├── components/
    │   ├── layout/
    │   │   ├── SiteLayout.tsx  ← Wrapper
    │   │   ├── Topbar.tsx      ← Üst info şeridi
    │   │   ├── Header.tsx      ← Sticky glassmorphism nav
    │   │   ├── Footer.tsx      ← Koyu gradient footer
    │   │   └── StickyButtons.tsx ← WhatsApp + Call
    │   └── home/
    │       ├── Hero.tsx        ← Cinematic açılış (logo gölgeli, aurora)
    │       └── WelcomeSection.tsx ← Hoş geldiniz + 4 özellik kartı
    └── lib/
        ├── constants.ts        ← Şirket bilgileri, nav linkleri
        ├── settings.ts         ← getSettings, getPageSeo
        ├── types.ts            ← Tüm DB tipleri
        └── supabase/
            ├── client.ts       ← Browser client
            └── server.ts       ← Server client + service role
```

---

## SORUN GİDERME

**`createBrowserClient` not found**: `npm install @supabase/ssr` eksik kalmış olabilir.

**Image hostname error**: `next.config.js`'de `remotePatterns` listesi var, yeni domain eklersen oraya ekle.

**Logo görünmüyor**: `site_settings` tablosunda `logo_url` boş, dolu değilse Hero "Quvars" yazılı yedek gösterir.

**RLS error: new row violates row-level security**: Kullanıcı authenticated değil, admin paneline giriş yapmış olmalı.
