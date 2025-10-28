// src/components/modules/__tests__/ContactForm.test.jsx

import React from 'react';
// 🚨 IMPORTACIÓN CORRECTA: Añade 'cleanup' (para borrar el DOM) aquí
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
// 🚨 IMPORTACIÓN CORRECTA: Añade 'afterEach' (para que la limpieza ocurra después de cada test) aquí
import { expect, describe, test, afterEach } from 'vitest';
import ContactForm from '../ContactForm';

afterEach(() => {
    cleanup(); // Limpia el DOM después de cada test
});
// --- PRUEBAS DEL COMPONENTE CONTACTFORM (REQUISITO P4, P5, P6) ---

describe('ContactForm Component', () => {

  // Test 1: Renderizado básico del formulario y campos (REQUISITO P6)
  test('Renderiza el encabezado y el botón de envío', () => {
    render(<ContactForm />);
    
    // Verifica que el título y el botón existan en el DOM
    expect(screen.getByText('Envíanos un mensaje')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Enviar Mensaje/i })).toBeInTheDocument();
    
    // Verifica que los campos obligatorios existan
    expect(screen.getByLabelText(/Nombre \*/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email \*/i)).toBeInTheDocument();
  });
  
  // Test 2: Prueba de Estado - El estado se actualiza al escribir (REQUISITO P4)
  test('El estado se actualiza correctamente al ingresar texto en el campo Nombre', () => {
    render(<ContactForm />);
    const nameInput = screen.getByLabelText(/Nombre \*/i);
    
    // 🚨 Simular Evento de usuario: escribir en el campo
    fireEvent.change(nameInput, { target: { value: 'Juan Pérez', name: 'nombre' } });
    
    // Verificar que el valor del campo refleje el nuevo estado
    expect(nameInput.value).toBe('Juan Pérez');
  });

  // Test 3: Prueba de Eventos - Muestra errores de validación al enviar vacío (REQUISITO P5)
  test('Muestra el error de validación cuando se envía el formulario con campos obligatorios vacíos', async () => {
    render(<ContactForm />);
    const submitButton = screen.getByRole('button', { name: /Enviar Mensaje/i });

    // 🚨 Simular Evento de usuario: hacer clic en el botón de envío
    fireEvent.click(submitButton);

    // Verificar que los mensajes de error condicionales (P2) se muestren
    expect(await screen.findByText('El nombre es obligatorio.')).toBeInTheDocument();
    expect(await screen.findByText('El email es obligatorio.')).toBeInTheDocument();
    expect(await screen.findByText('Debes aceptar los términos y condiciones.')).toBeInTheDocument();
    
    // Nota: Si este test pasa, significa que tu lógica de validación y el renderizado condicional (P2) están funcionando.
  });

  // Test 4: Prueba de Eventos - Muestra mensaje de éxito al enviar correctamente (REQUISITO P5)
  test('Muestra el mensaje de éxito si el formulario es válido', () => {
    render(<ContactForm />);
    
   // Llenar todos los campos obligatorios
    fireEvent.change(screen.getByLabelText(/Nombre \*/i), { target: { value: 'Juan', name: 'nombre' } });
    fireEvent.change(screen.getByLabelText(/Email \*/i), { target: { value: 'juan@test.com', name: 'email' } });
    
    //  Simular la selección de un valor no vacío
    fireEvent.change(screen.getByLabelText(/Tipo de Proyecto \*/i), { target: { value: 'sitio-web', name: 'tipo_proyecto' } });
    
    fireEvent.change(screen.getByLabelText(/Asunto \*/i), { target: { value: 'Consulta', name: 'asunto' } });
    fireEvent.change(screen.getByLabelText(/Mensaje \*/i), { target: { value: 'Hola mundo', name: 'mensaje' } });
    fireEvent.click(screen.getByRole('checkbox', { name: /Acepto los términos y condiciones \*/i }));

    const submitButton = screen.getByRole('button', { name: /Enviar Mensaje/i });
    
    //  Simular Evento de envío
    fireEvent.click(submitButton);

    // Verificar que el componente renderice el mensaje de éxito (Renderizado condicional)
    expect(screen.getByText('¡Gracias! Tu mensaje ha sido enviado con éxito. Te contactaremos pronto.')).toBeInTheDocument();
  });
});