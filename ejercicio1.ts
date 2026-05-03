interface Producto {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
}

const catalogo: Producto[] = [
    { id: 1, name: "Portatil", price: 999.99, inStock: true },
    { id: 2, name: "Movil", price: 499.99, inStock: false },
    { id: 3, name: "Tablet", price: 299.99, inStock: true },   
    { id: 4, name: "Raton", price: 49.99, inStock: true },
    { id: 5, name: "Teclado", price: 89.99, inStock: false },
    { id: 6, name: "Monitor", price: 199.99, inStock: true }
];

// El total de productos de nuestro catálogo.
console.log("Total de productos en el catálogo: ", catalogo.length);

// Filtrar el catálogo y que muestre los productos con un precio mayor de 100. 
const productosCaros = catalogo.filter(producto => producto.price > 100);
console.log("Productos con precio mayor a 100: ", productosCaros);

// Filtrar el catálogo y mostrar los productos en stock.
const productosEnStock = catalogo.filter(producto => producto.inStock);
console.log("Productos en stock: ", productosEnStock);

// Utilizar el método map para transformar el array del punto anterior en nuevo array que contenga solo los nombres de los productos disponibles.
const nombresProductosEnStock = productosEnStock.map(producto => producto.name);
console.log("Nombres de productos en stock: ", nombresProductosEnStock);

// Búsqueda de un elemento por el campo id.
const productoBuscado = catalogo.find(producto => producto.id === 2);
console.log("Producto buscado: ", productoBuscado);