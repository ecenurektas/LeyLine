# LeyLine – Genshin Impact Build & Resin Planlayıcı

Genshin Impact karakterlerini takip etmek, sahip olunan veya hedeflenen karakterleri işaretlemek, minimum kullanılabilir stat hedeflerini izlemek ve Resin/Mora harcamalarını optimize etmek için geliştirilmiş web uygulaması.

**Canlı Demo:** [Netlify linki 5. adımdan sonra eklenecek]

## Özellikler

- **Güncel Karakter Havuzu:** API üzerinden tüm karakterleri ikonlarıyla birlikte otomatik yükler (`genshin-db` + `jmp.blue` yedek kaynak).
- **Tam CRUD & LocalStorage:** Yeni karakter ekleme, listeleme, detaylı/hızlı güncelleme ve silme işlemleri tarayıcıda kalıcı olarak saklanır.
- **Aktif Build Takibi:** Seviye (`+5`), silah (`+5`) ve talent (`+1`) ilerleme kontrolleri.
- **Minimum Stat Hedefleri:** Her karakterin detay sayfasında artifact seti, silah önerileri ve özelleştirilebilir stat barları (ER%, Crit Rate, Crit DMG vb.).
- **Takım Önerileri:** Sahip olunan karakter sayısına göre otomatik sıralanan meta takımlar ve rotasyon ipuçları.
- **Resin & Mora Planlayıcı:** Original/Condensed/Fragile Resin ve Mora takibi, günün açık talent domainleri ve optimal harcama sırası.

## Kullanılan Teknolojiler

- React + TypeScript + Vite
- Tailwind CSS
- Lucide React
- LocalStorage

## Kurulum

```bash
git clone [https://github.com/KULLANICI_ADIN/LeyLine.git](https://github.com/KULLANICI_ADIN/LeyLine.git)
cd LeyLine
npm install
npm run dev
```

## Ekran Görüntüleri

![Aktif Buildler](./screenshots/active-builds.png)
![Karakter Havuzu](./screenshots/roster.png)
![Karakter Detay](./screenshots/detail.png)