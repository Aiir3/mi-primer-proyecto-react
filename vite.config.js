// vite.config.js (O vite.config.ts)

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // 🚨 CONFIGURACIÓN DE VITEST (NECESARIO PARA EL TESTING)
  test: {
    globals: true, // Permite usar 'describe', 'test', 'expect' sin importarlos
    environment: 'jsdom', // Simula el DOM del navegador
    setupFiles: './src/setupTests.js', // Archivo de configuración global (lo crearemos a continuación)
  },
})