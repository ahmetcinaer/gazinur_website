# Gazinur Petrol Lojistik — Kurumsal Web Sitesi (Faz 1 Ön Yüz)

**Gazinur Petrol Lojistik San. ve Tic. A.Ş.** için geliştirilmiş modern, B2B endüstriyel estetikte çok sayfalı kurumsal web sitesinin **Faz 1 (Ön Yüz)** sürümüdür.

## Teknoloji Yığını

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Stil & Tema:** Tailwind CSS v4 + Açık/Koyu Mod (Dark Mode) desteği
- **Tipografi:** `IBM Plex Sans` (`next/font/google`, `latin` + `latin-ext`, sayılarda `tabular-nums`)
- **İkonlar:** `lucide-react`

## Öne Çıkan Özellikler

- **Çift Dil (`TR | EN`):** Üst menüden anlık Türkçe / İngilizce geçiş (`localStorage` kalıcılığı, dinamik `document.title` ve yerelleştirilmiş API yanıtları).
- **Koyu / Açık Mod:** `TR | EN` seçicisinin hemen yanında tema geçiş simgesi (`localStorage` kalıcılığı).
- **7/24 Destek Hattı:** Sağ altta yüzen hızlı iletişim penceresi (WhatsApp, telefon ve teklif formuna hızlı yönlendirme).
- **Google Maps Entegrasyonu:**
  - İstasyonlarımız sayfasında 6 istasyon için etkileşimli Google Maps paneli, *"Haritada Göster"* ve *"Yol Tarifi"* bağlantıları.
  - İletişim sayfasında canlı Başpınar OSB Google Maps haritası.
  - Ana Sayfa Türkiye rota haritasında **Koridor Şeması / Google Maps** geçişi ve çok duraklı rota bağlantıları.
- **Yönetim Kadrosu:** Kurumsal sayfada **Başkanın Mesajı** ve 4'lü **Yönetim Kadrosu** bölümü (Faz 2 Admin Panelinden isim/fotoğraf güncellemeye hazır).

## Sayfa Mimarisi

| Rota | Açıklama |
| :--- | :--- |
| `/` | Ana Sayfa (Hero, 4'lü güven metrikleri, 3 hizmet kartı, rota haritası, İSG/Kalite, CTA) |
| `/kurumsal` | Hakkımızda, 2011–2026 tarihçe, Misyon & Vizyon, Başkanın Mesajı, Yönetim Kadrosu, 4 Operasyonel İlke |
| `/hizmetlerimiz` | 3 detaylı hizmet satırı (ADR Sınıf 3 tanker lojistiği, toptan tedarik, depolama) ve 4 adımlı sevkiyat süreci |
| `/filo-ve-altyapi` | 4'lü filo metrikleri, 3 tanker sınıfı kartı, 6 sütunlu teknik envanter tablosu ve dijital telemetri |
| `/kalite-ve-belgeler` | 6 indirilebilir PDF belge kartı, İSG politikası ve Tedarikçi Onay Dosyası talep formu |
| `/istasyonlarimiz` | Kurumsal filo ikmali, Google Maps istasyon haritası ve Park/Yakıt/Saat/Konum bilgili 6 istasyon kartı |
| `/iletisim` | Merkez ofis künyesi, canlı Google Maps konumu ve KVKK onaylı B2B Teklif Formu |
| `/yasal/[slug]` | KVKK Aydınlatma Metni, Çerez Politikası, İSG Politikası, Bilgi Toplumu Hizmetleri |
| `POST /api/quotes` | B2B teklif formu doğrulama ve Faz 1 bellek içi kayıt uç noktası |
| `POST /api/supplier-package` | Tedarikçi onay dosyası talep uç noktası |

## Yerel Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi ve çalıştırma:

```bash
npm run build
npm run start
```

Doğrulama komutları:

```bash
npx tsc --noEmit
npm run lint
```

## Sonraki Aşama

Faz 2 kapsamında veritabanı bağlantısı ve `/admin` yönetim paneli eklenecektir.
