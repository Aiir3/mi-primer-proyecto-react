// src/components/common/Footer.jsx

import React from 'react';

function Footer() {
  return (
    <footer className="footer">
        <div className="container">
            <div className="footer-content">
                <div className="footer-info">
                    <h3>Nuestro Portafolio</h3>
                    <p>Desarrolladores web especializados en crear experiencias digitales únicas y memorables que
                        impulsan el crecimiento de tu negocio.</p>
                </div>
                <div className="footer-links">
                    <a href="index.html">Inicio</a>
                    <a href="posts-page.html">Posts</a>
                    <a href="gallery.html">Galería</a>
                    <a href="contacto.html">Contacto</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 Nuestro Portafolio. Todos los derechos reservados.</p>
            </div>
        </div>
    </footer>
  );
}

export default Footer;