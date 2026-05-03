// 1) Clase básica con propiedades públicas y método simple
class Persona {
  public nombre: string;
  public ciudad: string;

  constructor(nombre: string, ciudad: string) {
    this.nombre = nombre;
    this.ciudad = ciudad;
  }

  saludar(): string {
    return `Hola, soy ${this.nombre} de ${this.ciudad}`;
  }
}

const p1 = new Persona("Ana", "Tarragona");
console.log("1) Persona.saludar →", p1.saludar());

// 2) Modificadores: private + readonly, y getters/setters para validar
class PersonaConEdad {
  public nombre: string;
  private _edad: number; // solo accesible dentro de la clase
  readonly id: number; // no se puede reasignar tras el constructor

  constructor(id: number, nombre: string, edad: number = 0) {
    this.id = id;
    this.nombre = nombre;
    this._edad = 0; // inicializamos
    this.edad = edad; // usamos el setter con validación
  }

  get edad(): number {
    return this._edad;
  }

  set edad(valor: number) {
    if (valor < 0 || valor > 120) {
      throw new Error("La edad debe estar entre 0 y 120.");
    }
    this._edad = Math.floor(valor);
  }

  descripcion(): string {
    return `[${this.id}] ${this.nombre} — ${this.edad} años`;
  }
}

const p2 = new PersonaConEdad(1, "Luis", 29);
console.log("2) PersonaConEdad.descripcion →", p2.descripcion());
// p2.id = 99;              // Error: 'id' es readonly
// p2._edad = 200;          // Error: '_edad' es private (ni compila)
p2.edad = 30; // usamos el setter
console.log("2) Edad actualizada →", p2.edad);

// 3) Herencia: Estudiante extiende PersonaConEdad
class Estudiante extends PersonaConEdad {
  public nota: number; // 0–10

  constructor(id: number, nombre: string, edad: number, nota: number = 0) {
    super(id, nombre, edad); // llamamos al constructor de la clase base
    this.nota = nota;
  }

  esAprobado(): boolean {
    return this.nota >= 5;
  }

  // Sobrescritura de descripción
  descripcion(): string {
    const base = super.descripcion();
    return `${base} — nota: ${this.nota} (${
      this.esAprobado() ? "aprobado" : "suspenso"
    })`;
  }
}

const e1 = new Estudiante(2, "María", 21, 9.1);
const e2 = new Estudiante(3, "Carlos", 22, 4.8);

console.log("3) Estudiante.descripcion e1 →", e1.descripcion());
console.log("3) Estudiante.descripcion e2 →", e2.descripcion());
console.log("3) Estudiante.esAprobado e2 →", e2.esAprobado());
