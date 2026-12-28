# zmkagency.com

ZMK Agency (ZMK Ajans) web sitesi: React 19, Vite, Firebase.

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm test` | Testler |
| `npm run lint` | Kod denetimi |
| `npm run build` | Siteyi derler, her adres için ayrı HTML dosyası ve `sitemap.xml` üretir |

## Adresler

- Bütün adresler `/` ile biter. Site içi bağlantılarda `components/ui` içindeki `Link` kullanılır; bunu kod denetimi de zorunlu tutar.
- Yayınlanan adreslerin listesi `scripts/routes.mjs` dosyasındadır. Blog yazısı, hizmet ve Kırıkkale sayfaları veri dosyalarından kendiliğinden eklenir. `App.jsx` içine elle eklenen sayfa bu listeye de yazılır; yazılmazsa `npm test` hata verir.
- Yayın sunucusunda (Render) `/*` için yeniden yazma kuralı olmamalı. Hedefi `/index.html` olan kural, sonunda `/` olmayan her adreste ana sayfayı açar. Hedefi `/*/index.html` olan kural gerçek sayfaları doğru açar ama olmayan adreste boş sayfa döndürür. İkisi de 28 Aralık 2026'da canlı sitede görüldü. Render'ın açıklamasına göre kural yoksa olmayan adreste `404.html` çıkar.

## İçerik

- Bu depo herkese açıktır: fiyat listesi, indirim ve iç not buraya yazılmaz. `/fiyatlar/` sayfası fiyatı neyin belirlediğini anlatır (`src/data/pricingData.js`).
- Rakam, yorum ve referans yalnız gerçekse ve müşteri onay verdiyse eklenir.
