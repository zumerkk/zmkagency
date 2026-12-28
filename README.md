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
- Yayın sunucusunda (Render) yeniden yazma kuralı `/*` → `/*/index.html` (Rewrite) olacak şekilde hazırlanmıştır. Hedef `/index.html` ise sonunda `/` olmayan her adres ana sayfayı açar, uydurma adresler de 404 yerine var görünür.

## İçerik

- Bu depo herkese açıktır: fiyat listesi, indirim ve iç not buraya yazılmaz. `/fiyatlar/` sayfası fiyatı neyin belirlediğini anlatır (`src/data/pricingData.js`).
- Rakam, yorum ve referans yalnız gerçekse ve müşteri onay verdiyse eklenir.
