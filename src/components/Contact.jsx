import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Contact.css';
import { serverTimestamp } from 'firebase/firestore';
import { recordLead } from '../lib/recordLead';
import siteConfig from '../config/siteConfig';
import { MapPin, Mail, Phone, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

const { street, postalCode, locality } = siteConfig.address;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, ${postalCode} ${locality}`)}`;

const Contact = ({ t }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState(''); // 'loading', 'success', 'error'
    const [focusedField, setFocusedField] = useState(null);
    const submitting = useRef(false);

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting.current) return;
        submitting.current = true;
        setStatus('loading');

        try {
            await recordLead({
                name: formData.name,
                phone: formData.phone,
                message: formData.message,
                type: 'Contact Form',
                status: 'New',
                timestamp: serverTimestamp()
            }, 'contact_section');
            setStatus('success');
            setFormData({ name: '', phone: '', message: '' });
            setTimeout(() => setStatus(''), 5000);
        } catch (error) {
            console.error("Error adding document: ", error);
            setStatus('error');
        } finally {
            submitting.current = false;
        }
    };

    return (
        <section id="contact" className="contact-section">
            {/* Background Atmosphere */}
            <div className="contact-glow-1"></div>
            <div className="contact-glow-2"></div>

            <div className="container contact-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="contact-header"
                >
                    <h2 className="section-title">{t.title}</h2>
                    <p className="contact-subtitle">{t.subtitle}</p>
                </motion.div>

                <div className="contact-content-wrapper">
                    {/* Left Column: Info Cards */}
                    <motion.div
                        className="contact-info-wrapper"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="info-card">
                            <div className="info-icon">
                                <MapPin size={24} />
                            </div>
                            <div className="info-text">
                                <h4>Adres</h4>
                                <p>Delice İş Hanı, Yenidoğan, Hürriyet Cd. No: 6/50 Kat:5, 71200 Merkez/Kırıkkale</p>
                            </div>
                        </a>

                        <a href={`mailto:${siteConfig.contact.email}`} className="info-card">
                            <div className="info-icon">
                                <Mail size={24} />
                            </div>
                            <div className="info-text">
                                <h4>E-Posta</h4>
                                <p>{siteConfig.contact.email}</p>
                            </div>
                        </a>

                        <a href={`tel:${siteConfig.contact.phone}`} className="info-card">
                            <div className="info-icon">
                                <Phone size={24} />
                            </div>
                            <div className="info-text">
                                <h4>Telefon</h4>
                                <p>{siteConfig.contact.phoneDisplay}</p>
                            </div>
                        </a>

                        <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="info-card">
                            <div className="info-icon">
                                <Phone size={24} />
                            </div>
                            <div className="info-text">
                                <h4>WhatsApp Business</h4>
                                <p>{siteConfig.contact.whatsappDisplay}</p>
                            </div>
                        </a>

                        {/* Google Maps Embed */}
                        <div className="contact-map-wrapper" style={{
                            borderRadius: '16px',
                            overflow: 'hidden',
                            border: '1px solid rgba(255,255,255,0.08)',
                            marginTop: '8px'
                        }}>
                            <iframe
                                title="ZMK Agency Kırıkkale Ofis"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3050.0!2d33.5131!3d39.8461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x407b3da7a5555555%3A0x1234567890abcdef!2sDelice+%C4%B0%C5%9F+Han%C4%B1%2C+Yenido%C4%9Fan%2C+H%C3%BCrriyet+Cd.+No%3A+6%2F50+Kat%3A5%2C+71100+K%C4%B1r%C4%B1kkale+Merkez%2FK%C4%B1r%C4%B1kkale!5e0!3m2!1str!2str!4v1709540000000!5m2!1str!2str"
                                width="100%"
                                height="200"
                                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)', opacity: 0.8 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </motion.div>

                    {/* Right Column: Glass Form */}
                    <motion.div
                        className="glass-form-container"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit}>
                            <div className={`form-group ${focusedField === 'name' ? 'focused' : ''}`}>
                                <label>{t.namePlaceholder || "ADINIZ"}</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    value={formData.name}
                                    onChange={handleInput}
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                />
                            </div>
                            <div className={`form-group ${focusedField === 'phone' ? 'focused' : ''}`}>
                                <label>{t.phonePlaceholder || "TELEFON"}</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    className="form-input"
                                    value={formData.phone}
                                    onChange={handleInput}
                                    onFocus={() => setFocusedField('phone')}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                />
                            </div>
                            <div className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}>
                                <label>{t.messagePlaceholder || "PROJE DETAYLARI"}</label>
                                <textarea
                                    name="message"
                                    className="form-textarea"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleInput}
                                    onFocus={() => setFocusedField('message')}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="submit-btn-apex"
                                disabled={status === 'loading'}
                            >
                                {status === 'loading' ? (
                                    <div className="spinner"></div>
                                ) : (
                                    <>
                                        {t.submit || "GÖNDER"} <ArrowRight size={18} />
                                    </>
                                )}
                            </button>

                            <AnimatePresence>
                                {status === 'success' && (
                                    <motion.div
                                        className="form-status success"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        <CheckCircle size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '5px' }} />
                                        Mesajınız alındı. En kısa sürede dönüş yapacağız.
                                    </motion.div>
                                )}
                                {status === 'error' && (
                                    <motion.div
                                        className="form-status error"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        <AlertCircle size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '5px' }} />
                                        Bir hata oluştu. Lütfen WhatsApp üzerinden ulaşın.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
