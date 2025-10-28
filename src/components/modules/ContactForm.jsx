// src/components/modules/ContactForm.jsx (Código completo con todos los campos migrados)

import React, { useState } from 'react'; 
// ... (Aquí van las funciones validate y handleSubmit definidas en el paso anterior) ...

function ContactForm() {
    // ESTADO INICIAL (Asegúrate de que esta variable tenga todos los campos)
    const [formData, setFormData] = useState({ 
        nombre: '', email: '', telefono: '', empresa: '',
        tipo_proyecto: '', presupuesto: '', asunto: '', mensaje: '',
        newsletter: false, terminos: false,
    });
    
    // ... (Aquí va la función handleChange definida en el paso anterior) ...
    // ... (Aquí va la función handleSubmit definida en el paso anterior) ...

    return (
        <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Envíanos un mensaje</h2>
                <p>Cuéntanos sobre tu proyecto y te contactaremos pronto.</p>

                {/* CAMPO NOMBRE (Ejemplo Base) */}
                <div className="form-row">
                    <div className={`form-group ${errors.nombre ? 'has-error' : ''}`}>
                        <label htmlFor="nombre">Nombre *</label>
                        <input 
                            type="text" id="nombre" name="nombre" 
                            value={formData.nombre} 
                            onChange={handleChange} 
                            className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                        />
                        {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
                    </div>
                </div>

                {/* BLOQUE: EMAIL y TELÉFONO */}
                <div className="form-row">
                    <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                        <label htmlFor="email">Email *</label>
                        <input type="email" id="email" name="email" 
                            value={formData.email} onChange={handleChange} 
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    
                    {/* 🚨 CAMPO MIGRADO: TELÉFONO */}
                    <div className="form-group">
                        <label htmlFor="telefono">Teléfono</label>
                        <input type="tel" id="telefono" name="telefono"
                            value={formData.telefono} onChange={handleChange}
                            className="form-control" // Sin validación obligatoria
                        />
                    </div>
                </div>

                {/* 🚨 CAMPO MIGRADO: EMPRESA */}
                <div className="form-group">
                    <label htmlFor="empresa">Empresa</label>
                    <input type="text" id="empresa" name="empresa"
                        value={formData.empresa} onChange={handleChange}
                        className="form-control"
                    />
                </div>

                {/* 🚨 CAMPO MIGRADO: TIPO DE PROYECTO (Select) */}
                <div className={`form-group ${errors.tipo_proyecto ? 'has-error' : ''}`}>
                    <label htmlFor="tipo_proyecto">Tipo de Proyecto *</label>
                    <select id="tipo_proyecto" name="tipo_proyecto" 
                        value={formData.tipo_proyecto} onChange={handleChange} 
                        className={`form-select ${errors.tipo_proyecto ? 'is-invalid' : ''}`}>
                        
                        <option value="">Selecciona una opción</option>
                        <option value="sitio-web">Sitio Web Corporativo</option>
                        <option value="ecommerce">Tienda Online</option>
                        {/* Agrega el resto de las options aquí */}
                        <option value="aplicacion">Aplicación Web</option>
                        <option value="rediseño">Rediseño de Sitio</option>
                        <option value="mantenimiento">Mantenimiento Web</option>
                        <option value="consultoria">Consultoría</option>
                        <option value="otro">Otro</option>
                    </select>
                    {errors.tipo_proyecto && <div className="invalid-feedback">{errors.tipo_proyecto}</div>}
                </div>

                {/* 🚨 CAMPO MIGRADO: PRESUPUESTO (Select) */}
                <div className="form-group">
                    <label htmlFor="presupuesto">Presupuesto Aproximado</label>
                    <select id="presupuesto" name="presupuesto"
                        value={formData.presupuesto} onChange={handleChange}
                        className="form-select">
                        
                        <option value="">Selecciona un rango</option>
                        <option value="menos-500.000">Menos de $500.000</option>
                        {/* Agrega el resto de las options aquí */}
                        <option value="500.000-1.000.000">$500.000 - $1.000.000</option>
                        <option value="1.000.000-1.500.000">$1.000.000 - $1.500.000</option>
                        <option value="1.500.000-2.000.000">$1.500.000 - $2.000.000</option>
                        <option value="mas-2.000.000">Más de $2.000.000</option>
                    </select>
                </div>
                
                {/* ... (El resto de los campos: asunto, mensaje, checkboxes) ... */}
                
                <button type="submit" className="btn btn-primary btn-full">
                    Enviar Mensaje
                </button>
            </form>
        </div>
    );
}

export default ContactForm;