// 1) Objeto simple con inferencia de tipos
const persona = {
  id: 1,
  nombre: "Ana",
  edad: 22,
};
console.log("1) Objeto inferido →", persona);

// 2) Objeto tipado explícitamente con un type
type Persona = {
  id: number;
  nombre: string;
  edad: number;
};

const estudiante: Persona = {
  id: 2,
  nombre: "Luis",
  edad: 21,
};
console.log("2) Objeto tipado con type →", estudiante);

// 3) Interface (similar a type, pero más orientado a modelos/contratos)
interface Usuario {
  id: number;
  nombre: string;
  email: string;
  activo: boolean;
}

const usuario: Usuario = {
  id: 100,
  nombre: "María",
  email: "maria@example.com",
  activo: true,
};
console.log("3) Objeto tipado con interface →", usuario);

// 4) Diferencias prácticas entre type e interface
// a) type permite alias y uniones
type ID = number | string;

let codigo: ID = 123;
codigo = "ABC123"; // válido, porque ID admite string o number
console.log("4a) type con unión →", codigo);

// b) interface permite extender (herencia)
interface Empleado extends Usuario {
  puesto: string;
}

const empleado: Empleado = {
  id: 200,
  nombre: "Carlos",
  email: "carlos@example.com",
  activo: true,
  puesto: "Profesor",
};
console.log("4b) interface extendida →", empleado);

// 5) Propiedades opcionales y readonly
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string; // opcional
  readonly serie: string; // solo lectura
}

const prod: Producto = {
  id: 1,
  nombre: "Teclado",
  precio: 30,
  serie: "TEC-1234",
};

prod.descripcion = "Teclado mecánico";
// prod.serie = "MODIFICADO"; // Error: readonly no permite cambios
console.log("5) Opcionales y readonly →", prod);
