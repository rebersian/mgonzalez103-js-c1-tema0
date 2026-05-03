// 1) Tipado de parámetros y del valor de retorno
function sumar(a: number, b: number): number {
  return a + b;
}
console.log("1) sumar(2, 3) →", sumar(2, 3));

// 2) Parámetros opcionales (?) y con valor por defecto
function saludar(nombre: string, saludo?: string): string {
  const prefijo = saludo ?? "Hola"; // usamos "Hola" si saludo es undefined
  return `${prefijo}, ${nombre}`;
}
console.log("2) saludar('Ana') →", saludar("Ana"));
console.log("2) saludar('Ana', 'Buenas') →", saludar("Ana", "Buenas"));

function incrementar(nota: number, delta: number = 0.5): number {
  const nueva = nota + delta;
  return nueva > 10 ? 10 : Math.round(nueva * 10) / 10;
}
console.log("2) incrementar(4.9) →", incrementar(4.9));
console.log("2) incrementar(9.9, 1) →", incrementar(9.9, 1));

// 3) Funciones flecha (arrow functions)
const esAprobado = (nota: number): boolean => nota >= 5;
console.log("3) esAprobado(6.2) →", esAprobado(6.2));
console.log("3) esAprobado(4.2) →", esAprobado(4.2));

// 4) Funciones que no devuelven valor (void)
function mostrarMensaje(mensaje: string): void {
  console.log("4) mostrarMensaje →", mensaje);
}
mostrarMensaje("Este es un ejemplo de función con retorno void");
