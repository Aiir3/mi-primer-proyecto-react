// src/components/modules/ContactForm.jsx

import React, { useState } from 'react';

// 1. FUNCIÓN DE VALIDACIÓN (Definida FUERA del componente para evitar re-creaciones)
const validate = (formValues) => {
    const errors = {};
    if (!formValues.nombre) {
        errors.nombre = 'El nombre es obligatorio.';
    }
    if (!formValues.email) {
        errors.email = 'El email es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
        errors.email = 'El formato de email no es válido.';
    }
    if (!formValues.asunto) {
        errors.asunto = 'El asunto es obligatorio.';
    }
    if (!formValues.mensaje) {
        errors.mensaje = 'El mensaje es obligatorio.';
    }
    if (!formValues.terminos) {
        errors.terminos = 'Debes aceptar los términos y condiciones.';
    }
    // Asegúrate de validar los campos 'select' si son obligatorios (como tipo_proyecto)
    if (!formValues.tipo_proyecto) { 
        errors.tipo_proyecto = 'Debes seleccionar un tipo de proyecto.';
    }
    return errors;
};


// 2. COMPONENTE PRINCIPAL
function ContactForm() {
    const [formData, setFormData] = useState({ 
        nombre: '', email: '', telefono: '', empresa: '',
        tipo_proyecto: '', presupuesto: '', asunto: '', mensaje: '',
        newsletter: false, terminos: false,
    });
    
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // FUNCIÓN PARA MANEJAR EL CAMBIO EN LOS INPUTS (AHORA DENTRO DE CONTACTFORM)
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        
        if (errors[name]) {
             setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    // FUNCIÓN PARA MANEJAR EL ENVÍO (AHORA DENTRO DE CONTACTFORM)
    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate(formData); 
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            // Lógica de éxito
            console.log('Formulario válido, enviando datos:', formData);
            setIsSubmitted(true);
        } else {
            // Lógica de error
            console.log('Formulario inválido, errores:', validationErrors);
        }
    };

    if (isSubmitted) {
        return (
            <div className="alert alert-success mt-4">
                ¡Gracias! Tu mensaje ha sido enviado con éxito. Te contactaremos pronto.
            </div>
        );
    }

    return (
        <div className="contact-form-section">
            {/* 🚨 AQUÍ handleSubmit YA ES ACCESIBLE */}
            <form className="contact-form" onSubmit={handleSubmit}> 
                <h2>Envíanos un mensaje</h2>
                <p>Cuéntanos sobre tu proyecto y te contactaremos pronto.</p>

                {/* CAMPO NOMBRE */}
                <div className="form-row">
                    <div className={`form-group ${errors.nombre ? 'has-error' : ''}`}>
                        <label htmlFor="nombre">Nombre *</label>
                        <input 
                            type="text" id="nombre" name="nombre" 
                            value={formData.nombre} onChange={handleChange} 
                            className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                        />
                        {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
                    </div>
                </div>

                {/* EMAIL y TELÉFONO */}
                <div className="form-row">
                    <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                        <label htmlFor="email">Email *</label>
                        <input type="email" id="email" name="email" 
                            value={formData.email} onChange={handleChange} 
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    
                    {/* CAMPO MIGRADO: TELÉFONO */}
                    <div className="form-group">
                        <label htmlFor="telefono">Teléfono</label>
                        <input type="tel" id="telefono" name="telefono"
                            value={formData.telefono} onChange={handleChange}
                            className="form-control"
                        />
                    </div>
                </div>

                {/* CAMPO MIGRADO: EMPRESA */}
                <div className="form-group">
                    <label htmlFor="empresa">Empresa</label>
                    <input type="text" id="empresa" name="empresa"
                        value={formData.empresa} onChange={handleChange}
                        className="form-control"
                    />
                </div>

                {/* CAMPO MIGRADO: TIPO DE PROYECTO (Select) */}
                <div className={`form-group ${errors.tipo_proyecto ? 'has-error' : ''}`}>
                    <label htmlFor="tipo_proyecto">Tipo de Proyecto *</label>
                    <select id="tipo_proyecto" name="tipo_proyecto" 
                        value={formData.tipo_proyecto} onChange={handleChange} 
                        className={`form-select ${errors.tipo_proyecto ? 'is-invalid' : ''}`}>
                        
                        <option value="">Selecciona una opción</option>
                        <option value="sitio-web">Sitio Web Corporativo</option>
                        <option value="ecommerce">Tienda Online</option>
                        <option value="aplicacion">Aplicación Web</option>
                        <option value="rediseño">Rediseño de Sitio</option>
                        <option value="mantenimiento">Mantenimiento Web</option>
                        <option value="consultoria">Consultoría</option>
                        <option value="otro">Otro</option>
                    </select>
                    {errors.tipo_proyecto && <div className="invalid-feedback">{errors.tipo_proyecto}</div>}
                </div>

                {/* CAMPO MIGRADO: PRESUPUESTO (Select) */}
                <div className="form-group">
                    <label htmlFor="presupuesto">Presupuesto Aproximado</label>
                    <select id="presupuesto" name="presupuesto"
                        value={formData.presupuesto} onChange={handleChange}
                        className="form-select">
                        
                        <option value="">Selecciona un rango</option>
                        <option value="menos-500.000">Menos de $500.000</option>
                        <option value="500.000-1.000.000">$500.000 - $1.000.000</option>
                        <option value="1.000.000-1.500.000">$1.000.000 - $1.500.000</option>
                        <option value="1.500.000-2.000.000">$1.500.000 - $2.000.000</option>
                        <option value="mas-2.000.000">Más de $2.000.000</option>
                    </select>
                </div>
                
                {/* CAMPO ASUNTO */}
                <div className="form-group">
                    <label htmlFor="asunto">Asunto *</label>
                    <input type="text" id="asunto" name="asunto" 
                        value={formData.asunto} onChange={handleChange} 
                        className={`form-control ${errors.asunto ? 'is-invalid' : ''}`}
                    />
                    {errors.asunto && <div className="invalid-feedback">{errors.asunto}</div>}
                </div>

                {/* CAMPO MENSAJE */}
                <div className="form-group">
                    <label htmlFor="mensaje">Mensaje *</label>
                    <textarea id="mensaje" name="mensaje" rows="6" 
                        value={formData.mensaje} onChange={handleChange} 
                        className={`form-control ${errors.mensaje ? 'is-invalid' : ''}`}
                        placeholder="Cuéntanos más detalles sobre tu proyecto..."></textarea>
                    {errors.mensaje && <div className="invalid-feedback">{errors.mensaje}</div>}
                </div>

                {/* CHECKBOX TÉRMINOS Y CONDICIONES (Requisito Obligatorio) */}
                <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                        <input type="checkbox" name="terminos" 
                            checked={formData.terminos} onChange={handleChange}
                        />
                        <span className="checkmark"></span>
                        Acepto los términos y condiciones *
                    </label>
                    {errors.terminos && <div className="invalid-feedback d-block">{errors.terminos}</div>}
                </div>

                <button type="submit" className="btn btn-primary btn-full">
                    Enviar Mensaje
                </button>
            </form>
        </div>
    );
}

export default ContactForm;