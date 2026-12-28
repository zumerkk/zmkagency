import React from 'react';
import { motion } from 'framer-motion';
import { Ghost, EyeOff, Smartphone, TrendingDown, CheckCircle, ArrowRight } from 'lucide-react';
import '../styles/EsnafLanding.css';
import SEO from '../components/SEO';
import WizardForm from '../components/WizardForm';
import { Link } from '../components/ui';
import siteConfig from '../config/siteConfig';
import { works } from '../data/workData';
import { pageUrl } from '../lib/paths';
import { content as translations } from '../translations';

// Small-business work from the same list /calismalar shows. Real projects are
// the only proof on this page: no counts, percentages or remaining-slot timers.
const LOCAL_WORKS = ['kahvalti-konagi', '71ev', 'gizli-home'];
const localWorks = works.filter((work) => LOCAL_WORKS.includes(work.id));

const EsnafLanding = ({ t }) => {
    // The page has no English version yet, so the EN toggle keeps the Turkish text.
    const content = t.esnafLanding || translations.tr.esnafLanding;
    const [showWizard, setShowWizard] = React.useState(false);

    // Initial wizard data for this package
    const wizardInitialData = {
        type: ['Local Business', 'Web Design'],
        budget: 'Belirtilmedi', // the wizard opens on the contact step when this is set
        details: 'Esnaf Paketi Başvurusu'
    };

    const iconMap = {
        Ghost: Ghost,
        EyeOff: EyeOff,
        Smartphone: Smartphone,
        TrendingDown: TrendingDown
    };

    // Structured data for esnaf package
    const esnafSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": content.solution.title,
        "description": content.solution.description,
        "url": pageUrl('/esnaf-paket'),
        "provider": { "@type": "Organization", "@id": `${siteConfig.url}/#organization` },
        "areaServed": { "@type": "City", "name": siteConfig.address.locality }
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Esnaf Dijitalleşme Paketi nedir?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": content.solution.description + " Paket içeriği: " + content.solution.features.join(", ")
                }
            }
        ]
    };

    return (
        <>
            <SEO
                title="Esnaf Dijitalleşme Paketi - ZMK Agency"
                description="Kırıkkale esnafına özel web sitesi, harita kaydı ve sosyal medya yönetimi. Bölgesel hakimiyet paketi ile müşterilerinizi artırın."
                schema={[esnafSchema, faqSchema]}
            />

            <div className="esnaf-landing">

                {/* Hero Section */}
                <section className="esnaf-hero section-padding">
                    <div className="esnaf-container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="esnaf-badge">{content.hero.badge}</span>
                            <h1>{content.hero.title}</h1>
                            <p>{content.hero.subtitle}</p>
                            <button className="btn-esnaf-primary" onClick={() => setShowWizard(true)}>
                                {content.hero.cta} <ArrowRight size={20} />
                            </button>
                        </motion.div>
                    </div>
                </section>

                {/* Problem Section */}
                <section className="esnaf-problem section-padding">
                    <div className="esnaf-container">
                        <div className="section-header text-center">
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{content.problem.title}</h2>
                        </div>
                        <div className="problem-grid">
                            {content.problem.items.map((item, idx) => {
                                const Icon = iconMap[item.icon] || Ghost;
                                return (
                                    <motion.div
                                        key={idx}
                                        className="problem-card"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        viewport={{ once: true }}
                                    >
                                        <div className="problem-icon">
                                            <Icon size={24} />
                                        </div>
                                        <p>{item.text}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Solution / Package Section */}
                <section className="esnaf-solution section-padding">
                    <div className="esnaf-container">
                        <motion.div
                            className="package-card-highlight"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <div className="glow-effect"></div>
                            <span className="esnaf-badge" style={{ background: '#4ade80', color: '#000' }}>
                                {content.solution.badge}
                            </span>
                            <h2 style={{ fontSize: '3rem', margin: '20px 0' }}>{content.solution.title}</h2>
                            <p style={{ color: '#9ca3af', fontSize: '1.2rem' }}>{content.solution.description}</p>

                            <p className="package-quote">{content.solution.quote}</p>

                            <div className="features-list-checklist">
                                {content.solution.features.map((feature, i) => (
                                    <div key={i} className="check-item">
                                        <CheckCircle className="check-icon-green" size={24} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="btn-esnaf-primary" onClick={() => setShowWizard(true)} style={{ width: '100%', justifyContent: 'center', padding: '20px' }}>
                                Hemen Başla <ArrowRight size={20} />
                            </button>
                        </motion.div>
                    </div>
                </section>

                {/* Work */}
                <section className="esnaf-proof section-padding">
                    <div className="esnaf-container">
                        <h2>{content.works.title}</h2>
                        <div className="esnaf-works">
                            {localWorks.map((work) => (
                                <article className="esnaf-work" key={work.id}>
                                    <img src={work.image} alt={work.title} width="640" height="400" loading="lazy" decoding="async" />
                                    <h3>{work.title}</h3>
                                    <p className="esnaf-work__sector">{work.sector}</p>
                                    <p>{work.summary}</p>
                                </article>
                            ))}
                        </div>
                        <Link to="/calismalar" className="esnaf-works__all">
                            {content.works.cta} <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="esnaf-final section-padding">
                    <div className="esnaf-container">
                        <h2 style={{ fontSize: '3rem', marginBottom: '40px' }}>{content.ctaFinal.title}</h2>
                        <button className="btn-esnaf-primary" onClick={() => setShowWizard(true)} style={{ fontSize: '1.5rem', padding: '20px 60px' }}>
                            {content.ctaFinal.btn}
                        </button>
                    </div>
                </section>

            </div>

            {showWizard && (
                <WizardForm
                    t={t.wizard}
                    onClose={() => setShowWizard(false)}
                    initialData={wizardInitialData}
                    source="Esnaf Landing Page"
                />
            )}
        </>
    );
};

export default EsnafLanding;
