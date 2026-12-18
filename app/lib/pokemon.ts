const API = "https://pokeapi.co/api/v2";

export type Pokemon = {
  id: number;
  name: string;
  weight: number;
  height: number;
  image: string;
};

export async function getPokemonList(limit = 151): Promise<Pokemon[]> {
  const res = await fetch(`${API}/pokemon?limit=${limit}`, {
    cache: "no-store",
  });
  const data = await res.json();

  return Promise.all(
    data.results.map(async (p: { url: string }) => {
      const detail = await fetch(p.url, { cache: "no-store" }).then((r) =>
        r.json()
      );
      return {
        id: detail.id,
        name: detail.name,
        weight: detail.weight,
        height: detail.height,
        image: detail.sprites.other["official-artwork"].front_default,
      };
    })
  );
}

export async function getPokemon(
  identifier: string | number
): Promise<Pokemon | null> {
  const res = await fetch(`${API}/pokemon/${identifier}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  const detail = await res.json();

  return {
    id: detail.id,
    name: detail.name,
    weight: detail.weight,
    height: detail.height,
    image: detail.sprites.other["official-artwork"].front_default,
  };
}