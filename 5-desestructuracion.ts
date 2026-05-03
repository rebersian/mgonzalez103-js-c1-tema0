// 0) Tipo base
interface Alumno {
  id: number;
  nombre: string;
  nota: number;
}

// 1) Desestructuración de OBJETOS
const alumno: Alumno = {
  id: 1,
  nombre: "Ana",
  nota: 8.4,
};

// a) Extraer propiedades con el mismo nombre
const { id, nombre, nota } = alumno;
console.log("1a) Básica →", id, nombre, nota);

// b) Alias de propiedades (renombrar al extraer)
const { nombre: nombreCompleto } = alumno;
console.log("1b) Alias →", nombreCompleto);

// c) Rest operator (obtener el resto de propiedades)
const { nota: notaActual, ...restoAlumno } = alumno;
console.log("1c) Rest operator →", "nota:", notaActual, "resto:", restoAlumno);

// 2) Desestructuración de ARRAYS de OBJETOS
const alumnos: Alumno[] = [
  alumno,
  { id: 2, nombre: "Luis", nota: 4.9 },
  { id: 3, nombre: "María", nota: 9.1 },
];

// a) Tomar el primero y el resto
const [primerAlumno, ...resto] = alumnos;
console.log("2a) Primer alumno →", primerAlumno);
console.log("2a) Resto →", resto);
