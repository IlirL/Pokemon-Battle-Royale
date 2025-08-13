// Battle utility functions

export function calculateVoteStats(votes, aId, bId) {
  const aVotes = Number(votes[aId] || 0);
  const bVotes = Number(votes[bId] || 0);
  const total = aVotes + bVotes;

  return {
    aVotes,
    bVotes,
    total,
    aPercent: total === 0 ? 0 : Math.round((aVotes / total) * 100),
    bPercent: total === 0 ? 0 : Math.round((bVotes / total) * 100),
    winner: aVotes === bVotes ? null : aVotes > bVotes ? aId : bId,
  };
}

export function getPokemonDisplayName(pokemon) {
  if (!pokemon) return "";
  return pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
}

export function formatPokemonStats(pokemon) {
  if (!pokemon) return {};

  return {
    weight: `${(pokemon.weight / 10).toFixed(1)} kg`,
    height: `${(pokemon.height / 10).toFixed(1)} m`,
    baseExperience: pokemon.base_experience || "Unknown",
  };
}

// Validate if a vote is allowed
export function canVote(myVote, isConnected) {
  return !myVote && isConnected;
}

// Get winner display text
export function getWinnerText(winner, pokemonA, pokemonB) {
  if (!winner) return null;

  const winnerPokemon = pokemonA?.id === winner ? pokemonA : pokemonB;
  return `🏆 ${getPokemonDisplayName(winnerPokemon)} Wins!`;
}
