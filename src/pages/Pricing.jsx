import React, { useState } from 'react';
import SEO from '../components/SEO';
import Reveal from '../components/ui/Reveal';
import PageHero from '../components/ui/PageHero';
import { DisplayHeading, Button, TextCTA } from '../components/ui';
import WizardForm from '../components/WizardForm';
import { quoteSteps, serviceCategories, extras, assurances } from '../data/pricingData';
import siteConfig from '../config/siteConfig';
import { pageUrl } from '../lib/paths';
import '../styles/home.css';
import '../styles/page.css';
import '../styles/pages/pricing.css';

/**
 * /fiyatlar — how a price is set, and the quote request.
 *
 * No amounts are published: the page explains what each service covers and
 * what moves its price, then hands over to the quote wizard. Content lives in
 * src/data/pricingData.js, which must stay free of amounts and internal notes.
 */
const Pricing = ({ wizardT }) => {
  const [showWizard, setShowWizard] = useState(false);

  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'ZMK Agency Hizmetleri',
    url: pageUrl('/fiyatlar'),
    itemListElement: serviceCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item.name, description: item.note },
      }))
    ),
  };

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${siteConfig.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Fiyat Teklifi', item: pageUrl('/fiyatlar') },
    ],
  };

  return (
    <>
      <SEO
        title="Kırıkkale Web Sitesi ve Reklam Fiyat Teklifi"
        description="Web sitesi, sosyal medya, reklam, SEO, çekim ve yazılım için fiyatı ne belirler? Kapsamı konuşalım; süreyi ve tutarı yazılı teklifle verelim."
        keywords="kırıkkale web tasarım fiyatları, sosyal medya yönetimi fiyat, reklam ajansı fiyat teklifi, kurumsal kimlik fiyat"
        schema={catalogSchema}
        breadcrumbs={breadcrumbs}
      />

      <PageHero
        label="Fiyat Teklifi"
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Fiyat Teklifi' }]}
        lines={['Önce kapsam,', <span className="zmk-gold" key="2">sonra yazılı fiyat.</span>]}
        lead="Aynı isimli iki işin kapsamı aynı olmuyor. Önce ihtiyacınızı dinliyor, sonra neyin dahil olduğunu, süreyi ve tutarı tek bir yazılı teklifte veriyoruz."
        actions={
          <>
            <Button onClick={() => setShowWizard(true)}>Teklif Al</Button>
            <Button href={siteConfig.contact.whatsapp} variant="ghost">WhatsApp'tan Ulaş</Button>
          </>
        }
      />

      {/* How a quote is made */}
      <section className="zmk-chapter zmk-chapter--obsidian">
        <div className="zmk-container">
          <Reveal className="page-head">
            <p className="zmk-micro">Süreç</p>
            <h2 className="zmk-h2 r-up">Teklif nasıl çıkıyor?</h2>
          </Reveal>

          <Reveal className="local-points">
            {quoteSteps.map((step, i) => (
              <div className="local-point r-up" key={step.no} style={{ transitionDelay: `${i * 80}ms` }}>
                <p className="zmk-micro local-point__n">{step.no}</p>
                <h3 className="local-point__title">{step.title}</h3>
                <p className="local-point__text">{step.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Services, by category, each with what moves its price */}
      {serviceCategories.map((cat, index) => (
        <section
          className={`zmk-chapter ${index % 2 === 0 ? 'zmk-chapter--carbon' : 'zmk-chapter--obsidian'}`}
          key={cat.id}
          id={cat.id}
          aria-labelledby={`cat-${cat.id}`}
        >
          <div className="zmk-container">
            <Reveal className="page-head">
              <p className="zmk-micro">{String(index + 1).padStart(2, '0')} — Hizmet</p>
              <h2 className="zmk-h2 r-up" id={`cat-${cat.id}`}>{cat.title}</h2>
              <p className="zmk-lead r-up">{cat.tagline}</p>
            </Reveal>

            <Reveal className="price-table">
              {cat.items.map((item, i) => (
                <div className="price-row r-up" key={item.name} style={{ transitionDelay: `${i * 40}ms` }}>
                  <h3 className="price-row__name">{item.name}</h3>
                  <p className="price-row__note">{item.note}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className="price-factors r-up">
              <h3 className="zmk-micro price-factors__label">Fiyatı ne belirler</h3>
              <p>{cat.factors}</p>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Extras */}
      <section className="zmk-chapter zmk-chapter--graphite">
        <div className="zmk-container">
          <Reveal className="page-head">
            <p className="zmk-micro">Ek işler</p>
            <h2 className="zmk-h2 r-up">Tek seferlik ek hizmetler</h2>
          </Reveal>

          <Reveal>
            <ul className="price-extras">
              {extras.map((extra, i) => (
                <li className="r-up" key={extra} style={{ transitionDelay: `${i * 35}ms` }}>{extra}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Assurances */}
      <section className="zmk-chapter zmk-chapter--obsidian">
        <div className="zmk-container">
          <Reveal className="page-head">
            <p className="zmk-micro">Çalışma şeklimiz</p>
            <h2 className="zmk-h2 r-up">Sürpriz maliyet yok</h2>
          </Reveal>

          <Reveal className="price-assurances">
            {assurances.map((a, i) => (
              <div className="price-assurance r-up" key={a.title} style={{ transitionDelay: `${i * 70}ms` }}>
                <h3 className="price-assurance__title">{a.title}</h3>
                <p className="price-assurance__text">{a.text}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="r-up" style={{ marginTop: 'var(--s8)' }}>
            <TextCTA to="/zmk-360">Aylık bütünleşik model: ZMK 360</TextCTA>
          </Reveal>
        </div>
      </section>

      {/* Closing */}
      <section className="zmk-chapter zmk-chapter--ivory chapter-closing">
        <div className="zmk-container">
          <Reveal className="chapter-closing__inner">
            <DisplayHeading
              as="h2"
              className="chapter-closing__title"
              lines={['Kapsamı netleştirelim,', <span className="zmk-dim" key="2">kesin teklifi verelim.</span>]}
            />
            <div className="chapter-closing__foot r-up">
              <div className="chapter-closing__actions">
                <Button onClick={() => setShowWizard(true)}>Teklif Al</Button>
                <Button href={siteConfig.contact.whatsapp} variant="ghost">WhatsApp'tan Ulaş</Button>
              </div>
              <p className="chapter-closing__note">{siteConfig.hours.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {showWizard && <WizardForm t={wizardT} onClose={() => setShowWizard(false)} />}
    </>
  );
};

export default Pricing;
