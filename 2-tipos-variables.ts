// 1) Inferencia vs tipado explícito
const curso = "Vue + TypeScript"; // inferido: string
let version = 3; // inferido: number
let alumnos: number = 35; // explícito

console.log("1) Inferencia/Explícito →", { curso, version, alumnos });

// 2) const vs let y alcance (scope)
const IVA = 0.21;
// IVA = 0.20; // Error si lo descomentas: const no permite reasignación

let contador = 0;
for (let i = 0; i < 3; i++) {
  contador += i;
}
// console.log(i); // Error si lo descomentas: i solo existe dentro del for (scope de bloque)
console.log("2) const/let/alcance →", { IVA, contador });

// 3) Tipos básicos: string, number, boolean
let nombre: string = "Ana";
let edad: number = 22;
let activo: boolean = true;

console.log("3) Tipos básicos →", { nombre, edad, activo });

// 4) null y undefined (presencia/ausencia de valor)
let nada: null = null;
let noDefinido: undefined = undefined;

console.log("4) null/undefined →", { nada, noDefinido });

// 5) any vs unknown
let datoFlexible: any = 123; // any desactiva el chequeo de tipos
datoFlexible = "hola";
console.log("5) any (sin seguridad) →", datoFlexible.toUpperCase()); // compila aunque podría fallar en ejecución

let seguro: unknown = "texto seguro"; // unknown obliga a comprobar el tipo antes de usar
// seguro.toUpperCase(); // Error de compilación si no comprobamos el tipo
if (typeof seguro === "string") {
  console.log("5) unknown (con comprobación) →", seguro.toUpperCase());
}
