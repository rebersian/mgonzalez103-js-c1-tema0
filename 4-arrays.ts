// 0) Modelo de datos
interface Alumno {
  id: number;
  nombre: string;
  nota: number; // 0–10
}

// 1) Array tipado
const alumnos: Alumno[] = [
  { id: 1, nombre: "Ana", nota: 8.4 },
  { id: 2, nombre: "Luis", nota: 4.9 },
  { id: 3, nombre: "María", nota: 9.1 },
  { id: 4, nombre: "Carlos", nota: 6.2 },
  { id: 5, nombre: "Elena", nota: 7.3 },
];
console.log("1) Alumnos →", alumnos);

// 2) Media global
let sumaGlobal = 0;
for (const alumno of alumnos) {
  sumaGlobal = sumaGlobal + alumno.nota;
}
const mediaGlobal =
  alumnos.length === 0
    ? 0
    : Math.round((sumaGlobal / alumnos.length) * 100) / 100;
console.log("2) Media global (for) →", mediaGlobal);

// 3) Filtrados: aprobados (≥5) y sobresalientes (≥9)
const aprobados = alumnos.filter((a) => a.nota >= 5);
const sobresalientes = alumnos.filter((a) => a.nota >= 9);
console.log("3) Aprobados →", aprobados);
console.log("3) Sobresalientes →", sobresalientes);

// 4) Media de aprobados
let sumaAprobados = 0;
for (const alumno of aprobados) {
  sumaAprobados = sumaAprobados + alumno.nota;
}
const mediaAprobados =
  aprobados.length === 0
    ? 0
    : Math.round((sumaAprobados / aprobados.length) * 100) / 100;
console.log("4) Media de aprobados (for) →", mediaAprobados);

// 5) Búsqueda con find por id y control de undefined
const buscadoId3 = alumnos.find((a) => a.id === 3);
if (buscadoId3 !== undefined) {
  console.log("5) Encontrado (id=3) →", {
    nombre: buscadoId3.nombre,
    nota: buscadoId3.nota,
  });
} else {
  console.log("5) No se encontró el alumno con id=3");
}

// 6) Map sencillo: obtener solo los nombres
const nombres = alumnos.map((a) => a.nombre);
console.log("6) Nombres →", nombres);

// 7) Orden por nota descendente (sin mutar el original)
const ordenDesc = alumnos.slice().sort((a, b) => b.nota - a.nota);
console.log("7) Orden descendente (copia) →", ordenDesc);
