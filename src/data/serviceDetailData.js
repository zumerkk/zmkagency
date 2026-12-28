/**
 * Individual service pages (/services/:slug).
 *
 * Extracted from NewServiceDetail.jsx so the page component holds layout only.
 * Each entry holds a title, value proposition, audience, includes list,
 * delivery estimate and FAQ. There is no price field: prices are quoted per
 * scope, see the note at the top of pricingData.js.
 *
 * `slugAliases` maps historical and alternative slugs onto the canonical one.
 * These drive the SEO canonical tag, so a slug must never be renamed here
 * without a matching redirect: old indexed URLs and links from the footer,
 * PillarPage and SolutionSelector all resolve through this table.
 */

export const serviceDetails = {
    'kurumsal-web-sitesi': {
        title: 'Kurumsal Web Sitesi',
        value: 'SEO uyumlu, mobil öncelikli, ışık hızında yüklenen modern web siteleri ile markanızın dijital vitrinini oluşturuyoruz.',
        audience: ['KOBİ\'ler ve orta ölçekli işletmeler', 'Kurumsal imajını güçlendirmek isteyen firmalar', 'Dijitalde profesyonel görünüm arayan markalar'],
        includes: ['Özel UX/UI Tasarım', 'CMS (İçerik Yönetimi Sistemi)', 'SEO Uyumlu Altyapı', 'Hızlı Yükleme (<1sn)', 'Çoklu Dil Desteği', 'Responsive (Mobil Uyumlu) Tasarım', 'Hosting & Domain Yönetimi', 'SSL Sertifikası'],
        delivery: '2-4 Hafta (kapsamlı projelerde 4-6 hafta)',
        faq: [
            { q: 'Hangi teknolojileri kullanıyorsunuz?', a: 'React, Next.js ve Vercel altyapısıyla en hızlı ve güvenli çözümleri sunuyoruz.' },
            { q: 'İçeriklerimi kendim güncelleyebilir miyim?', a: 'Evet, kullanımı kolay CMS paneli ile içeriklerinizi kolayca güncelleyebilirsiniz.' },
            { q: 'Bakım ve destek dahil mi?', a: 'İlk 3 ay teknik destek ve güncelleme dahildir. Sonrası için uygun bakım paketlerimiz mevcuttur.' }
        ]
    },
    'e-ticaret-cozumleri': {
        title: 'E-Ticaret Çözümleri',
        value: 'Yüksek dönüşüm oranlı, satış odaklı online mağazalar kuruyoruz. Stok yönetiminden kargo entegrasyonuna kadar uçtan uca cepheyi biz yönetiyoruz.',
        audience: ['Ürün satan her ölçekteki işletme', 'Mağazasını dijitale taşımak isteyen fiziksel dükkanlar', 'Pazaryerlerinde (Trendyol, Amazon) açılmak isteyen markalar'],
        includes: ['Gelişmiş Stok & Sipariş Yönetimi', 'Ödeme Sistemleri Entegrasyonu (iyzico, PayTR)', 'Pazaryeri Entegrasyonları (Trendyol, N11)', 'Kampanya & Kupon Modülleri', 'Kullanıcı Paneli', 'Kargo Entegrasyonu', 'Ürün Filtreleme & Arama'],
        delivery: '4-8 Hafta',
        faq: [
            { q: 'Hangi e-ticaret altyapılarını kullanıyorsunuz?', a: 'Shopify, İkas ve custom headless çözümler sunuyoruz. İhtiyacınıza göre en uygununu belirleriz.' },
            { q: 'Pazaryeri entegrasyonu dahil mi?', a: 'Evet, Trendyol, N11 ve diğer pazaryeri entegrasyonları proje kapsamına dahildir.' }
        ]
    },
    'ozel-yazilim-app': {
        title: 'Özel Yazılım / App',
        value: 'İş süreçlerinize özel iOS, Android ve web uygulamaları geliştiriyoruz. CRM, ERP ve SaaS çözümlerimizle dijital dönüşümünüzü tamamlayın.',
        audience: ['Kendi uygulamasını çıkarmak isteyen girişimciler', 'İş süreçlerini otomatize eden kurumsal firmalar', 'SaaS ürünü geliştirmek isteyen startup\'lar'],
        includes: ['iOS & Android Uygulama (React Native)', 'SaaS Geliştirme', 'CRM / ERP Entegrasyonları', 'Mikroservis Mimarisi', 'Bulut Altyapısı (AWS/GCP)', 'API Geliştirme', 'Kullanıcı Yönetimi & Auth'],
        delivery: '4-12 Hafta (proje kapsamına göre)',
        faq: [
            { q: 'Hem iOS hem Android\'e çıkabilir mi?', a: 'Evet, React Native ile tek kod tabanından her iki platformda da yayınlanır.' },
            { q: 'Kaynak kodları bize mi ait?', a: 'Evet, proje tamamlandığında tüm kaynak kodları size teslim edilir.' }
        ]
    },
    'lokal-seo': {
        title: 'Lokal SEO Paketi',
        value: 'Google Haritalar\'da ve yerel aramalarda görünün. Bölgenizdeki potansiyel müşteriler sizi bulsun.',
        audience: ['Belirli bir bölgede hizmet veren işletmeler', 'Restoran, klinik, berber gibi yerel dükkanlar', 'Kırıkkale ve çevre illerde görünürlük isteyen firmalar'],
        includes: ['Google My Business Optimizasyonu', 'Yerel Backlink Çalışması', 'Yorum & İtibar Yönetimi', 'Haftalık GMB Postları', 'Yerel anahtar kelime analizi', 'Rakip izleme raporu'],
        delivery: 'Aylık sürekli hizmet (ilk sonuçlar 1-3 ay)',
        faq: [
            { q: 'Ne kadar sürede sonuç alırım?', a: 'Google Haritalar\'da 4-8 hafta içinde görünür iyileşme beklenir. SEO organik sonuçlar için 2-4 ay.' },
            { q: 'Sadece Kırıkkale için mi?', a: 'Hayır, Türkiye\'nin her ili ve ilçesi için lokal SEO çalışması yapıyoruz.' }
        ]
    },
    'ulusal-global-seo': {
        title: 'Ulusal / Global SEO',
        value: 'Büyük ölçekli rekabette organik trafiğinizi katlayın. Teknik audit, içerik stratejisi ve otoriter backlink inşasıyla sektörünüzde otorite olun.',
        audience: ['Türkiye genelinde rekabet eden markalar', 'E-ticaret siteleri', 'Uluslararası pazara açılmak isteyen firmalar'],
        includes: ['Kapsamlı Teknik SEO Audit', 'İçerik Stratejisi & Blog Planı', 'Otoriter Backlink İnşası', 'Rakip Gap Analizi', 'Core Web Vitals İyileştirmesi', 'Sayfa Hızı Optimizasyonu', 'Schema Markup'],
        delivery: 'Aylık sürekli hizmet (ilk sonuçlar 3-6 ay)',
        faq: [
            { q: 'Garanti veriyor musunuz?', a: 'SEO\'da Google algoritması değişkendir, kesin sıra garantisi veremeyiz. Ancak veriye dayalı stratejilerle en yüksek etkiyi sağlıyoruz.' },
            { q: 'İçerik üretimi dahil mi?', a: 'Evet, aylık SEO odaklı blog yazıları ve sayfa optimizasyonları paket kapsamındadır.' }
        ]
    },
    'tanitim-filmi': {
        title: 'Tanıtım Filmi',
        value: 'Markanızı sinematik bir dille anlatın. 4K çekim, drone görüntüleri ve profesyonel post-prodüksiyon ile unutulmaz tanıtım filmleri.',
        audience: ['Kurumsal tanıtım ihtiyacı olan firmalar', 'E-ticaret ve sosyal medya için video içerik arayan markalar', 'Fuar, etkinlik ve lansman filmi isteyen şirketler'],
        includes: ['Senaryo & Storyboard', 'Profesyonel Seslendirme', 'Drone Çekimleri (4K)', 'Renk & Ses Miksajı', 'Sosyal Medya Teaserları', 'Müzik Lisansı'],
        delivery: '1-3 Hafta (konsepte göre)',
        faq: [
            { q: 'Drone çekimi dahil mi?', a: 'Evet, paketin içinde drone çekimi ve hava görüntüleri dahildir.' },
            { q: 'Kaç revizyon hakkımız var?', a: '2 revizyon turunu ücretsiz sunuyoruz. Ek revizyonlar için ayrı fiyatlandırma yapılır.' }
        ]
    },
    'urun-fotografciligi': {
        title: 'Ürün Fotoğrafçılığı',
        value: 'E-ticaret ve katalog için profesyonel, satış artıran ürün kareleri. Stüdyo ve dış mekan çekim imkanı.',
        audience: ['E-ticaret siteleri ve pazaryeri satıcıları', 'Katalog ve broşür tasaratacak firmalar', 'Sosyal medya için profesyonel görsel arayan markalar'],
        includes: ['Konsept Geliştirme', 'Dekupaj & Retouch', 'Model & Mekan Kullanımı', 'Yüksek Çözünürlüklü Teslim', 'Beyaz zemin & lifestyle çekim seçenekleri'],
        delivery: '3-7 Gün',
        faq: [
            { q: 'Kaç ürün çekimi dahil?', a: 'Paket detayı görüşmede belirlenir. Ürün bazlı ve paket fiyatlandırma seçenekleri mevcuttur.' },
            { q: 'Stüdyoda mı yoksa dış mekanda mı çekiyorsunuz?', a: 'Her iki seçenek de mümkündür. İhtiyacınıza göre mekan belirleriz.' }
        ]
    },
    'reklam-yonetimi-google': {
        title: 'Google Ads (SEM) Yönetimi',
        value: 'Google\'da arama sonuçlarının en tepesinde yer alın. Dönüşüm odaklı, bütçenizi maksimum verimle kullanan reklam kampanyaları.',
        audience: ['Hızlı müşteri kazanmak isteyen işletmeler', 'E-ticaret siteleri (Shopping Ads)', 'B2B hizmet sağlayıcılar'],
        includes: ['Anahtar Kelime Analizi', 'Rakip Analizi', 'Dönüşüm Kurulumu', 'Negatif Kelime Optimizasyonu', 'A/B Testleri', 'Aylık Performans Raporu'],
        delivery: 'Aylık sürekli yönetim',
        faq: [
            { q: 'Reklam bütçesi dahil mi?', a: 'Hayır. Google\'a ödenecek reklam bütçesi, yönetim ücretinden ayrıdır.' },
            { q: 'Minimum reklam bütçesi ne kadar olmalı?', a: 'Sektöre göre değişir, ancak etkili sonuçlar için aylık minimum 5.000-10.000₺ arası öneriyoruz.' }
        ]
    },
    'reklam-yonetimi-sosyal': {
        title: 'Sosyal Medya Reklamları',
        value: 'Facebook, Instagram, TikTok ve LinkedIn\'de hedef kitlenize nokta atışı ulaşın. Retargeting ve ROAS odaklı kampanyalar.',
        audience: ['Marka bilinirliği artırmak isteyen işletmeler', 'Uygulama indirme kampanyası yapan markalar', 'Lead generation arayan B2B şirketler'],
        includes: ['Hedef Kitle Segmentasyonu', 'Retargeting Kurguları', 'Kreatif Tasarım Desteği', 'Pixel & CAPI Kurulumu', 'ROAS Odaklı Yönetim', 'Aylık Video Rapor'],
        delivery: 'Aylık sürekli yönetim',
        faq: [
            { q: 'Kreatif görselleri siz mi hazırlıyorsunuz?', a: 'Evet, reklam tasarımları ve video kreatifler paket kapsamındadır.' },
            { q: 'Hangi platformlarda yönetim yapıyorsunuz?', a: 'Meta (Facebook/Instagram), TikTok, LinkedIn ve Pinterest reklam yönetimi yapıyoruz.' }
        ]
    },
    '360-retainer-startup-growth': {
        title: '360° Startup Growth',
        value: 'Girişimler ve küçük işletmeler için temel dijital varlık ve büyüme paketi. Sosyal medya, SEO ve raporlama tek elde.',
        audience: ['Yeni kurulan işletmeler', 'Dijital varlığını sıfırdan kurmak isteyen markalar', 'Sınırlı bütçeyle maksimum etki arayan firmalar'],
        includes: ['Sosyal Medya Yönetimi (2 Platform)', 'Haftalık 3 Post + 1 Reel', 'Temel SEO Optimizasyonu', 'Aylık Performans Raporu', 'E-posta Desteği'],
        delivery: 'Aylık retainer anlaşma (minimum 3 ay)',
        faq: [
            { q: 'Minimum kaç ay anlaşma gerekli?', a: 'Dijital pazarlamada sonuçlar zamana yayıldığından minimum 3 aylık anlaşma öneriyoruz.' },
            { q: 'Hangi sosyal medya platformlarını yönetiyorsunuz?', a: 'Instagram ve Facebook varsayılan olarak dahildir. Ek platform talepleri ayrıca değerlendirilir.' }
        ]
    },
    '360-retainer-market-domination': {
        title: '360° Market Domination',
        value: 'Sektör liderliği hedefleyen markalar için tam kapsamlı dijital departman. Growth hacking, viralgörüntüleme ve 7/24 VIP destek.',
        audience: ['Hızla büyüyen ve pazar liderliği hedefleyen şirketler', 'Ulusal/uluslararası ölçekte rekabet eden markalar', 'Tam kapsamlı dijital ajansa ihtiyaç duyan kurumlar'],
        includes: ['Tüm Dijital Platformlar', 'Günlük İçerik & Viral Prodüksiyon', 'Ulusal SEO & PR Çalışmaları', 'Growth Hacking Stratejileri', 'Kriz Yönetimi & İtibar Koruma', '7/24 VIP Destek Hattı', 'Haftalık Strateji Toplantıları'],
        delivery: 'Aylık retainer anlaşma',
        faq: [
            { q: 'Dedike bir ekip atanıyor mu?', a: 'Evet, markanıza özel account manager, stratejist ve içerik ekibi atanır.' },
            { q: 'Kriz yönetimi ne demek?', a: 'Olumsuz bir durum anında hızlı aksiyon alarak markanızın itibarını koruyoruz. 7/24 müdahale kapasitesi mevcuttur.' }
        ]
    },
    'marka-kurumsal': {
        title: 'Marka & Kurumsal Kimlik',
        value: 'Logodan marka kitabına, kartviziyetten sosyal medya kitine kadar markanızın profesyonel yüzünü tasarlıyoruz.',
        audience: ['Yeni kurulan işletmeler', 'Rebranding planlayan firmalar', 'Profesyonel kurumsal imaj arayan her ölçekteki marka'],
        includes: ['Logo Tasarımı', 'Renk Paleti & Tipografi', 'Kartvizit & Antetli Kağıt', 'Brand Book (Kullanım Kılavuzu)', 'Sosyal Medya Kit', 'Kurumsal Sunum Şablonu'],
        delivery: '2-4 Hafta',
        faq: [
            { q: 'Kaç logo alternatifi sunuyorsunuz?', a: '3 farklı konsept sunuyoruz. Seçilen konsept üzerinde 3 revizyon hakkınız vardır.' },
            { q: 'Brand Book nedir?', a: 'Logonuzun, renklerinizin ve tipografinizin nasıl kullanılacağını anlatan kurumsal kimlik kılavuzudur.' }
        ]
    }
};

export const slugAliases = {
    'e-ticaret': 'e-ticaret-cozumleri',
    'google-ads': 'reklam-yonetimi-google',
    'sosyal-medya': 'reklam-yonetimi-sosyal',
    'kurumsal-kimlik': 'marka-kurumsal',
    'ozel-yazilim': 'ozel-yazilim-app',
    'software': 'ozel-yazilim-app',
    'ulusal-seo': 'ulusal-global-seo',
};
