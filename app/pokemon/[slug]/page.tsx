export const instant = false;

import { getPokemon } from "../../lib/pokemon";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await res.json();
  return data.results.map((p: { name: string }) => ({ slug: p.name }));
}

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pokemon = await getPokemon(slug);

  if (!pokemon) return notFound();

  return (
    <div>
      <h1>{pokemon.name}</h1>
      <img src={pokemon.image} alt={pokemon.name} width={300} />
      <p>Poids : {pokemon.weight / 10} kg</p>
      <p>Taille : {pokemon.height / 10} m</p>
    </div>
  );
}