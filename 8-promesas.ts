// Utilidad para ver tiempos
const t0 = Date.now();
const stamp = (msg: string) => console.log(`[+${Date.now() - t0}ms] ${msg}`);

// 1) Crear una promesa básica y resolverla/rechazarla
function tarea(ms: number, ok: boolean = true): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ok) resolve(`Tarea OK tras ${ms}ms`);
      else reject(new Error(`Tarea falló tras ${ms}ms`));
    }, ms);
  });
}

// 1.a) Usando then / catch / finally
tarea(500, true)
  .then((msg) => {
    stamp(`1 THEN → ${msg}`);
  })
  .catch((err) => {
    stamp(`1 CATCH → ${(err as Error).message}`);
  })
  .finally(() => {
    stamp("1 FINALLY → siempre se ejecuta");
  });

// 2) Equivalente con async/await + try/catch
async function demoAsyncAwait() {
  try {
    const r1 = await tarea(300, true);
    stamp(`2 await r1 → ${r1}`);

    const r2 = await tarea(200, false); // forzamos un error
    stamp(`2 await r2 → ${r2}`); // no se ejecutará
  } catch (error) {
    stamp(`2 catch → ${(error as Error).message}`);
  } finally {
    stamp("2 finally → cierre de demoAsyncAwait");
  }
}
demoAsyncAwait();

// 3) Paralelizar con Promise.all (espera a que acaben todas)
async function demoParalelo() {
  try {
    stamp("3 lanzamos dos tareas en paralelo (700ms y 600ms)...");
    const [a, b] = await Promise.all([tarea(700, true), tarea(600, true)]);
    stamp(`3 resultados → A: "${a}" | B: "${b}"`);
  } catch (error) {
    stamp(`3 catch → ${(error as Error).message}`);
  }
}
demoParalelo();

// 4) Secuencial vs paralelo (comparación simple)
async function secuencial() {
  stamp("4.secuencial: empezamos");
  await tarea(300, true);
  await tarea(300, true);
  stamp("4.secuencial: fin (~600ms)");
}
async function paralelo() {
  stamp("4.paralelo: empezamos");
  await Promise.all([tarea(300, true), tarea(300, true)]);
  stamp("4.paralelo: fin (~300ms)");
}
secuencial().then(paralelo);
