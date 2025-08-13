
export async function fetchPokemon(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) throw new Error(`Failed to fetch Pokemon ${id}`);
  const data = await response.json();

  const sprites = data.sprites;
  const imageUrl =
    sprites.other?.["official-artwork"]?.front_default ||
    sprites.other?.home?.front_default ||
    sprites.front_default ||
    sprites.other?.dream_world?.front_default;

  return {
    id: data.id,
    name: data.name,
    sprites: {
      ...sprites,
      front_default: imageUrl,
      official_artwork: sprites.other?.["official-artwork"]?.front_default,
    },
    weight: data.weight,
    height: data.height,
    base_experience: data.base_experience,
  };
}

export function randomId() {
  return Math.floor(Math.random() * 898) + 1; 
}

export function getPokemonSprite(pokemon) {
  if (!pokemon?.sprites) return null;

  return (
    pokemon.sprites.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.other?.home?.front_default ||
    pokemon.sprites.front_default ||
    pokemon.sprites.other?.dream_world?.front_default ||
    null
  );
}
