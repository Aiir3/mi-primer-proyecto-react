// src/components/common/Header.jsx

import React from 'react';

function Header() {
  return (
    <header className="header">
        <nav className="navigation">
            <div className="nav-container">
                <div className="logo">
                    <h1>Nuestro Portafolio</h1>
                </div>
                <ul className="nav-menu">
                    <li><a href="index.html">Inicio</a></li>
                    <li><a href="posts-page.html">Posts</a></li>
                    <li><a href="gallery.html">Galería</a></li>
                    <li><a href="contacto.html">Contacto</a></li>
                </ul>
            </div>
        </nav>
    </header>
  );
}

export default Header;