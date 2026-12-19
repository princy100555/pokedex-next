const API = "https://pokeapi.co/api/v2";

export type Pokemon = {
  id: number;
  name: string;
  weight: number;
  height: number;
  image: string;
};

async function fetchWithRetry(url: string, retries = 3): Promise<any> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
}

export async function getPokemonList(limit = 151): Promise<Pokemon[]> {
  const data = await fetchWithRetry(`${API}/pokemon?limit=${limit}`);
  const results: Pokemon[] = [];

  for (const p of data.results) {
    const detail = await fetchWithRetry(p.url);
    results.push({
      id: detail.id,
      name: detail.name,
      weight: detail.weight,
      height: detail.height,
      image: detail.sprites.other["official-artwork"].front_default,
    });
  }

  return results;
}

export async function getPokemon(
  identifier: string | number
): Promise<Pokemon | null> {
  try {
    const detail = await fetchWithRetry(`${API}/pokemon/${identifier}`);
    return {
      id: detail.id,
      name: detail.name,
      weight: detail.weight,
      height: detail.height,
      image: detail.sprites.other["official-artwork"].front_default,
    };
  } catch {
    return null;
  }
}