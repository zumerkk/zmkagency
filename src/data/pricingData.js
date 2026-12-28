/**
 * What the quote page (/fiyatlar) lists: services, and what drives their price.
 *
 * No amounts, discounts or internal pricing notes in this file. The repository
 * is public and everything exported here is downloaded by every visitor, so a
 * note written for the team is read by the customer. The price list itself is
 * kept outside the repository.
 */

/* ─────────── Teklif nasıl çıkıyor ─────────── */
export const quoteSteps = [
    { no: '01', title: 'Konuşuyoruz', text: 'Ne istediğinizi, elinizde ne olduğunu ve ne zamana yetişmesi gerektiğini öğreniyoruz. Ofiste randevuyla, telefonda ya da WhatsApp’tan.' },
    { no: '02', title: 'Kapsamı yazıyoruz', text: 'Yapılacak işleri, adetleri ve teslim süresini yazıya döküyoruz. Neyin dahil olduğu baştan belli oluyor.' },
    { no: '03', title: 'Yazılı teklif veriyoruz', text: 'Tutarı KDV hariç ve KDV dahil ayrı ayrı yazıyoruz. Onaylarsanız iş, sözleşme ve faturayla başlıyor.' },
];

/* ─────────── 8 Hizmet Kategorisi ─────────── */
export const serviceCategories = [
    {
        id: 'web',
        title: 'Web Site Hizmetleri',
        tagline: 'Güven veren, hızlı çalışan, müşteri kazandıran dijital vitrinler.',
        factors: 'Sayfa sayısı, metin ve fotoğrafın kimden geleceği, kaç dilde olacağı, randevu, ödeme ya da yönetim paneli gerekip gerekmediği.',
        items: [
            { name: 'Tek Sayfa Landing Page', note: 'Kampanya, duyuru ve hızlı dönüşüm sayfaları için.' },
            { name: 'Başlangıç Kurumsal Web Site', note: 'Küçük işletmeler için sade kurumsal site.' },
            { name: 'Profesyonel Kurumsal Web Site', note: 'Kurumsal imaj, SEO altyapısı ve dönüşüm alanları birlikte.' },
            { name: 'Premium Kurumsal Web Site', note: 'Özel arayüz, gelişmiş SEO mimarisi ve yönetim altyapısı.' },
            { name: 'E-Ticaret Sitesi', note: 'Ürün, ödeme ve sipariş kurgusuna göre ölçeklenir.' },
            { name: 'Web Site Yenileme / Modernizasyon', note: 'Mevcut sitenizin tasarımı, hızı ve içeriği yenilenir.' },
            { name: 'Web Site Bakım Paketi', note: 'Yayın sonrası teknik bakım, küçük düzeltme ve takip.' },
        ],
    },
    {
        id: 'sosyal-medya',
        title: 'Sosyal Medya Yönetimi',
        tagline: 'Paylaşım değil; düzenli, profesyonel ve müşteri getiren sistem.',
        factors: 'Aylık video ve paylaşım sayısı, çekimin dahil olup olmadığı, yönetilecek hesap sayısı.',
        items: [
            { name: 'Aylık Sosyal Medya Yönetimi', note: 'İçerik planı, tasarım, metin ve paylaşım; düzenli görünürlük isteyen işletmeler için.' },
            { name: 'Sosyal Medya + Reels', note: 'Reels ağırlıklı içerik isteyen markalar için.' },
            { name: '360° Sosyal Medya + Çekim', note: 'Aylık profesyonel çekim dahil; büyük bayi veya zincirler için.' },
            { name: 'Story / Duyuru Tasarım Paketi', note: 'Kampanya, duyuru ve hızlı sosyal medya tasarımları.' },
            { name: 'Reels Edit Paketi', note: 'Kısa video kurgu, kapak ve paylaşım formatlama.' },
        ],
    },
    {
        id: 'reklam',
        title: 'Reklam Yönetimi',
        tagline: 'Doğru hedef kitle, doğru kreatif, doğru analiz.',
        factors: 'Yönetilecek kanal ve kampanya sayısı, görsel ve video ihtiyacı. Meta ve Google’a ödenen reklam bütçesi hizmet bedeline dahil değildir, ayrıca karşılanır.',
        items: [
            { name: 'Meta Reklam Yönetimi', note: 'Instagram ve Facebook reklamlarının kurulumu, takibi ve iyileştirilmesi.' },
            { name: 'Google Reklam Yönetimi', note: 'Google reklamlarının kurulumu, takibi ve iyileştirilmesi.' },
            { name: 'Meta + Google Reklam Yönetimi', note: 'İki kanal tek planla yönetilir.' },
            { name: 'Reklam Kreatif Tasarımı', note: 'Kısa ve özel tasarımlar; hızlı kampanya kreatifleri.' },
            { name: 'Kampanya Kurulumu', note: 'Pixel, dönüşüm, hedef kitle ve ilk kampanya kurulumu.' },
            { name: 'Aylık Reklam Raporlama', note: 'Harcamanın ve sonucun her ay raporlanması.' },
        ],
    },
    {
        id: 'seo',
        title: 'Google Görünürlüğü & SEO',
        tagline: 'Arayan müşteri sizi bulsun, rakibinizi değil.',
        factors: 'Sitenizin bugünkü durumu, hedeflenen şehir ve kelime sayısı, o kelimelerdeki rekabet.',
        items: [
            { name: 'Google Business Kurulum', note: 'İlk kurulum ve temel profil ayarları.' },
            { name: 'Google Business Optimizasyon', note: 'Profil düzeni, kategori, hizmet ve görsel optimizasyonu.' },
            { name: 'Google Haritalar SEO', note: 'Yerel görünürlük ve harita performansı için aylık çalışma.' },
            { name: 'Web Site SEO Başlangıç', note: 'Küçük işletmeler için sitenin temel SEO ayarları.' },
            { name: 'Aylık SEO Yönetimi', note: 'İçerik, teknik düzeltme ve sıralama takibiyle uzun dönemli çalışma.' },
            { name: 'Rakip Analizi + SEO Raporu', note: 'Tek seferlik teknik durum, rakip ve fırsat raporu.' },
            { name: 'Google Yorum Stratejisi / İtibar Yönetimi', note: 'Yorumların takibi ve yanıtlanması.' },
        ],
    },
    {
        id: 'cekim',
        title: 'Fotoğraf / Video Çekim',
        tagline: 'İşletmenizi profesyonel ve güvenilir gösteren vitrin.',
        factors: 'Çekim süresi ve yeri, drone ihtiyacı, kurgu, teslim edilecek video ya da fotoğraf sayısı.',
        items: [
            { name: 'Kısa İşletme Çekimi', note: '30–60 dakikalık çekim; küçük işletmeler için.' },
            { name: 'Profesyonel Çekim Günü', note: 'Bir tam gün çekim.' },
            { name: 'Ürün Çekimi', note: 'E-ticaret, katalog ve sosyal medya için ürün fotoğrafları.' },
            { name: 'Reels Çekim Paketi', note: 'Sosyal medya için kısa video çekimi ve temel kurgu.' },
            { name: 'Tanıtım Filmi', note: 'Kurumsal video; otel, fabrika ve büyük işletmeler için.' },
            { name: 'Drone Çekimi', note: 'Mekan, inşaat, fabrika ve etkinlik hava görüntüleri.' },
            { name: 'Video Edit Paketi', note: 'Mevcut görüntülerden sosyal medya ve web uyumlu kurgu.' },
            { name: 'Reels Kapak Tasarımı', note: 'Tekil kapak, kısa başlık ve paylaşım görseli.' },
        ],
    },
    {
        id: 'kimlik',
        title: 'Kurumsal Kimlik & Tasarım',
        tagline: 'İlk izlenim profesyonel olsun; güveniniz sorgulanmasın.',
        factors: 'Kaç parça tasarlanacağı, revize sayısı, baskının dahil olup olmadığı.',
        items: [
            { name: 'Logo Tasarımı Başlangıç', note: 'Yeni işletmeler için logo; 1 revize içerir.' },
            { name: 'Premium Logo Tasarımı', note: 'Marka çalışmasıyla birlikte yürüyen özel logo tasarımı.' },
            { name: 'Kurumsal Kimlik Paketi', note: 'Logo, renk ve yazı tipi, kartvizit ve antetli kağıt tek pakette.' },
            { name: 'Kartvizit Tasarımı', note: 'Baskıya hazır kurumsal kartvizit tasarımı.' },
            { name: 'Menü / Broşür / Afiş Tasarımı', note: 'Baskıya hazır menü, broşür ve afişler.' },
            { name: 'Sosyal Medya Şablon Seti', note: 'Paylaşım ve hikâyeler için markanıza özel şablonlar.' },
            { name: 'Marka Sunum Dosyası', note: 'Satış, teklif veya yatırım sunumu için profesyonel dosya.' },
            { name: 'Katalog Tasarımı', note: 'Ürün ve hizmet kataloğu; mini katalog seçeneği var.' },
        ],
    },
    {
        id: 'yazilim',
        title: 'Özel Yazılım Hizmetleri',
        tagline: 'Hazır sistem yetmiyorsa, işletmenize özel çalışan yazılım.',
        factors: 'Kaç ekran ve kaç farklı kullanıcı rolü olacağı, bağlanılacak diğer sistemler, eski verinin taşınıp taşınmayacağı.',
        items: [
            { name: 'Basit Panel / CRM', note: 'Müşteri, teklif ve iş takibi için sade yönetim paneli.' },
            { name: 'Randevu / Sipariş Sistemi', note: 'Müşterinizin internetten randevu aldığı ya da sipariş verdiği sistem.' },
            { name: 'Stok / Sipariş Takip Sistemi', note: 'Ürün, stok ve sipariş akışına göre modüler kurulum.' },
            { name: 'Apart / Yurt Yönetim Sistemi', note: 'Oda, ödeme, müşteri ve rapor takibi için özel panel.' },
            { name: 'Restoran Sipariş Sistemi', note: 'Menü, sipariş ve operasyon akışı tek sistemde.' },
            { name: 'Bayi / Teklif / Servis Takip Sistemi', note: 'Bayi, servis, teklif ve saha akışları için büyük ölçekli sistem.' },
            { name: 'Yapı İzleme / Bayi Takip Sistemi', note: 'Yurt, fabrika ve yapı izleme gibi büyük ölçekli projeler.' },
            { name: 'Özel Yazılım Geliştirme', note: 'Yukarıdakilere uymayan işler için sıfırdan geliştirilen sistem.' },
            { name: 'Yazılım Bakım / Destek', note: 'Canlı sistemler için teknik bakım, küçük geliştirme ve takip.' },
        ],
    },
    {
        id: 'mobil',
        title: 'Mobil Uygulama Hizmetleri',
        tagline: 'Markanız müşterinin cebinde.',
        factors: 'Ekran sayısı, üyelik, ödeme ve bildirim ihtiyacı, yönetim paneli, uygulamanın hangi mağazalarda yayınlanacağı.',
        items: [
            { name: 'Basit Mobil Uygulama', note: 'Temel ekranlar, form akışları ve marka uygulaması.' },
            { name: 'iOS + Android Uygulama', note: 'Tek kod tabanıyla iki platform.' },
            { name: 'Mobil Uygulama + Admin Panel', note: 'Yönetim paneli, kullanıcı ve içerik akışları dahil.' },
            { name: 'Sipariş / Randevu / Takip Uygulaması', note: 'Mobil uygulama ve operasyon paneli birlikte planlanır.' },
            { name: 'Uygulama Bakım Paketi', note: 'Market, hata düzeltme ve küçük sürüm desteği.' },
        ],
    },
];

/* ─────────── Ekstra Hizmetler ─────────── */
export const extras = [
    'Instagram Öne Çıkan Kapak Seti',
    '1 Aylık İçerik Takvimi',
    '10’lu Post Tasarım Paketi',
    '5’li Reels Kapak Paketi',
    'Google Yorum Kartı / QR Tasarımı',
    'Menü QR Sistem Kurulumu',
    'Dijital Menü Tasarımı',
    'WhatsApp Katalog Düzeni',
    'Link in Bio Sayfası',
    'Basit Tanıtım Sunumu',
];

/* ─────────── Güvence Şeridi ─────────── */
export const assurances = [
    { title: 'Sözleşme + Fatura', text: 'Her iş yazılı kapsam, sözleşme ve faturayla ilerler.' },
    { title: 'Net Kapsam', text: 'Neyin dahil olduğu bellidir; sürpriz maliyet çıkmaz.' },
    { title: 'Aylık Rapor', text: 'Yapılan işi ve sonucu her ay raporla görürsünüz.' },
    { title: 'Tek Muhatap', text: 'Web, reklam, sosyal medya ve yazılım için tek ekip.' },
];
