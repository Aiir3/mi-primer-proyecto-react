// src/App.jsx

import React, { useState } from 'react';
// Importa los componentes que acabas de crear
import Header from './components/common/Header'; 
import Footer from './components/common/Footer'; 
import ContactPage from './pages/ContactPage';

function App() {
  // Manejo de la navegación simulada (Requisito RF-004)
  const [currentPage, setCurrentPage] = useState('contact'); // EMPEZAREMOS EN CONTACTO

  const renderPage = () => {
    // Aquí pondrás todas tus páginas (Home, Galería, Posts, Contacto)
    switch(currentPage) {
      case 'contact':
        return <ContactPage />;
      // case 'home':
      //   return <HomePage />;
      default:
        return (
          <div className="container py-5">
            <h1>Página no encontrada (404)</h1>
            <button onClick={() => setCurrentPage('contact')}>Ir a Contacto</button>
          </div>
        );
    }
  };

  return (
    <>
      {/* El Header es estático y envuelve todo */}
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main>
        {/* Aquí se renderiza la página activa */}
        {renderPage()}
      </main>
      
      {/* El Footer es estático y envuelve todo */}
      <Footer />
    </>
  );
}

export default App;