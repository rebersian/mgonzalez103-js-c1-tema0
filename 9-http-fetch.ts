/**
 * HTTP con fetch
 * API de ejemplo: https://jsonplaceholder.typicode.com
 */

// 0) Modelo de datos
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
const BASE = "https://jsonplaceholder.typicode.com";

// Utilidad para imprimir bloques
function titulo(msg: string) {
  console.log("\n=== " + msg + " ===");
}

(async () => {
  // 1) GET simple: obtener un recurso y parsear JSON
  try {
    titulo("1) GET simple /posts/1");
    const res = await fetch(`${BASE}/posts/1`);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as Post;
    console.log("ID:", data.id, "TITLE:", data.title);
  } catch (err) {
    console.error("Error en GET simple:", (err as Error).message);
  }

  // 2) GET de lista: consultar varios, contar y mostrar algunos campos
  try {
    titulo("2) GET lista /posts");
    const res = await fetch(`${BASE}/posts`);
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
    const posts = (await res.json()) as Post[];
    console.log("Total de posts:", posts.length);
    console.log("Lista: ", posts);
  } catch (err) {
    console.error("Error en GET lista:", (err as Error).message);
  }
})();
