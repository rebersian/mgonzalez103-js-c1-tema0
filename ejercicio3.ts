interface Receta {
  id: number;
  name: string;
  rating: number;
}

interface RecipesResponse {
  recipes: Receta[];
  total: number;
  skip: number;
  limit: number;
}

// get las recetas de la API
async function getRecetas(): Promise<Receta[]> {
  const response = await fetch("https://dummyjson.com/recipes");

  if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

  const data: RecipesResponse = await response.json();
  return data.recipes;
}

// filtramos por rating >= 4.6
function filtrarRecetas(recetas: Receta[]): Receta[] {
  return recetas.filter(recipe => recipe.rating >= 4.6);
}

// Funcion principal
async function recipesFiltradas() {
  try {
    const recetas = await getRecetas();
    const filtered = filtrarRecetas(recetas);

    console.log(`Recetas encontradas (${filtered.length}):`);
    if (filtered.length === 0) {
      console.log("No se encontraron recetas");
      return;
    }

    filtered.forEach(recipe => {
      console.log(`${recipe.name}`);
    });

  } catch (error) {
    console.error("Error:", error);
  }
}

// Ejecuta el programa
recipesFiltradas();