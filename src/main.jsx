// src/main.jsx (Código Limpio y Consolidado)

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// --- CSS/STYLES IMPORTS ---
// 1. OBLIGATORIO: Importación de Bootstrap (Clases como container, btn-primary, etc.)
import 'bootstrap/dist/css/bootstrap.min.css';

// 2.  CSS ORIGINALES
import './index.css'; 
import './styles/styles.css'; 
import './styles/contacto.css'; 

// --- RENDERIZADO DE LA APLICACIÓN ---
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);