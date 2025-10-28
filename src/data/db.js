// src/data/db.js

// Estado inicial simulado de la base de datos (ARRAY DE OBJETOS)
let productsData = [
    { 
        id: 1, 
        name: "Laptop Gamer X", 
        category: "Portátiles", 
        price: 1500000, 
        stock: 5, 
        description: "Potente laptop para gaming de alta gama.",
        image: "laptop-gamer.jpg"
    },
    { 
        id: 2, 
        name: "Monitor Curvo 27'", 
        category: "Monitores", 
        price: 350000, 
        stock: 12, 
        description: "Experiencia inmersiva con alta frecuencia de refresco.",
        image: "monitor-curvo.jpg"
    },
    { 
        id: 3, 
        name: "Teclado Mecánico RGB", 
        category: "Periféricos", 
        price: 85000, 
        stock: 20, 
        description: "Teclas táctiles y retroiluminación personalizable.",
        image: "teclado-mecanico.jpg"
    }
];

// Variable para simular el ID autoincremental
let nextId = productsData.length > 0 ? productsData[productsData.length - 1].id + 1 : 1;


// === FUNCIONES CRUD ===

/**
 * C - Create: Añade un nuevo producto a la lista.
 * @param {Object} product Nuevo objeto de producto.
 * @returns {Object} El producto creado, incluyendo su nuevo ID.
 */
export const createProduct = (product) => {
    const newProduct = { ...product, id: nextId++ };
    productsData.push(newProduct);
    console.log(`[CRUD] Producto creado con ID: ${newProduct.id}`);
    return newProduct;
};

/**
 * R - Read: Obtiene todos los productos (o uno por ID, si se implementa).
 * @returns {Array<Object>} Lista de todos los productos.
 */
export const getAllProducts = () => {
    console.log(`[CRUD] Leyendo todos los productos. Total: ${productsData.length}`);
    // Simula un ligero retraso de red para la asincronía (opcional)
    // return new Promise(resolve => setTimeout(() => resolve(productsData), 100));
    return productsData;
};

/**
 * U - Update: Actualiza un producto existente por su ID.
 * @param {number} id ID del producto a actualizar.
 * @param {Object} updatedFields Campos a actualizar.
 * @returns {Object | null} El producto actualizado o null si no se encuentra.
 */
export const updateProduct = (id, updatedFields) => {
    const index = productsData.findIndex(p => p.id === id);
    
    if (index !== -1) {
        productsData[index] = { ...productsData[index], ...updatedFields };
        console.log(`[CRUD] Producto con ID ${id} actualizado.`);
        return productsData[index];
    }
    console.log(`[CRUD] Error: Producto con ID ${id} no encontrado para actualizar.`);
    return null;
};

/**
 * D - Delete: Elimina un producto por su ID.
 * @param {number} id ID del producto a eliminar.
 * @returns {boolean} true si se eliminó, false si no se encontró.
 */
export const removeProduct = (id) => {
    const initialLength = productsData.length;
    productsData = productsData.filter(p => p.id !== id);
    
    if (productsData.length < initialLength) {
        console.log(`[CRUD] Producto con ID ${id} eliminado.`);
        return true;
    }
    console.log(`[CRUD] Error: Producto con ID ${id} no encontrado para eliminar.`);
    return false;
};