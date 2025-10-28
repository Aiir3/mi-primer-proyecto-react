// src/pages/ContactPage.jsx
//Este componente ensambla la página completa de contacto, 
// incluyendo el Header de la página (hero-title), la información lateral y el ContactForm.
import React from 'react';
import ContactForm from '../components/modules/ContactForm';

function ContactPage() {
    return (
        <>
            <section id="inicio" className="hero">
                <div className="hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title">Contáctanos</h1>
                        <p className="hero-subtitle">
                            ¿Tienes un proyecto en mente? Nos encantaría escucharte.
                            Trabajemos juntos para hacer realidad tu visión digital.
                        </p>
                    </div>
                </div>
            </section>

            <section className="contact-main">
                <div className="container">
                    <div className="contact-content-expanded">
                        <div className="contact-info-section">
                            <div className="contact-info-card">
                                <h2>¿Hablamos?</h2>
                                <p>Estamos aquí para ayudarte con tu próximo proyecto web.
                                    Respondemos todos los mensajes en menos de 24 horas.</p>

                                <div className="contact-details">
                                    <div className="contact-item">
                                        <div className="contact-icon">📧</div>
                                        <div>
                                            <strong>Email</strong>
                                            <p>soal@email.com</p>
                                        </div>
                                    </div>

                                    <div className="contact-item">
                                        <div className="contact-icon">📱</div>
                                        <div>
                                            <strong>Teléfono</strong>
                                            <p>+56 9 12345678</p>
                                        </div>
                                    </div>

                                    <div className="contact-item">
                                        <div className="contact-icon">📍</div>
                                        <div>
                                            <strong>Ubicación</strong>
                                            <p>Santiago, Chile</p>
                                        </div>
                                    </div>

                                    <div className="contact-item">
                                        <div className="contact-icon">⏰</div>
                                        <div>
                                            <strong>Horarios</strong>
                                            <p>Lun - Vie: 9:00 - 18:00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="social-links">
                                <h3>Síguenos</h3>
                                <div className="social-icons">
                                    <a href="https://www.facebook.com/" className="social-icon" target="_blank">📘 Facebook</a>
                                    <a href="https://www.instagram.com/" className="social-icon" target="_blank">📷 Instagram</a>
                                    <a href="https://www.linkedin.com/" className="social-icon" target="_blank">💼 LinkedIn</a>
                                    <a href="https://x.com/?lang=es" className="social-icon" target="_blank">🐦 Twitter</a>
                                </div>
                            </div>
                        </div>
                        
                        {/* 1. Insertamos el componente del formulario */}
                        <ContactForm />
                        
                    </div>
                </div>
            </section>

            <section className="faq-section">
                <div className="container">
                    <h2 className="section-title">Preguntas Frecuentes</h2>
                    <div className="faq-grid">
                        <div className="faq-item">
                            <h3>¿Cuánto tiempo toma desarrollar un sitio web?</h3>
                            <p>Depende de la complejidad, pero generalmente entre 2-8 semanas para sitios estándar.</p>
                        </div>
                        <div className="faq-item">
                            <h3>¿Ofrecen mantenimiento post-lanzamiento?</h3>
                            <p>Sí, ofrecemos planes de mantenimiento mensual para mantener tu sitio actualizado y seguro.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3>¿Los sitios son responsive?</h3>
                            <p>Absolutamente. Todos nuestros sitios están optimizados para móviles y tablets.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ContactPage;