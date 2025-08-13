import React from "react";
import PokemonCard from "../../PokemonCard";
import ClashEffects from "./ClashEffects";

const BattleArena = ({
  pokemonA,
  pokemonB,
  isClashing,
  showWinnerAnimation,
  clashEffect,
  winner,
  stats,
  myVote,
  isConnected,
  battleEnded,
  onVoteA,
  onVoteB,
  aVotes,
  bVotes,
  aPercent,
  bPercent,
}) => {
  const getPokemonAClasses = () => {
    if (isClashing) {
      return "transform translate-x-3 -rotate-1 scale-102";
    }
    if (
      showWinnerAnimation &&
      (winner === pokemonA?.id || stats.aVotes === stats.bVotes)
    ) {
      return "transform scale-110 -rotate-2 z-30";
    }
    return "transform translate-x-0 rotate-0 scale-100";
  };

  const getPokemonBClasses = () => {
    if (isClashing) {
      return "transform -translate-x-3 rotate-1 scale-102";
    }
    if (
      showWinnerAnimation &&
      (winner === pokemonB?.id || stats.aVotes === stats.bVotes)
    ) {
      return "transform scale-110 rotate-2 z-30";
    }
    return "transform translate-x-0 rotate-0 scale-100";
  };

  const getWinnerFilter = (pokemonId) => {
    return showWinnerAnimation &&
      (winner === pokemonId || stats.aVotes === stats.bVotes)
      ? "drop-shadow(0 0 30px rgba(255, 215, 0, 0.8))"
      : "none";
  };

  return (
    <main className="grid md:grid-cols-2 gap-6 relative">
      <ClashEffects clashEffect={clashEffect} />

     
      <div
        className={`relative transition-all duration-600 ease-out ${getPokemonAClasses()}`}
        style={{
          transition: showWinnerAnimation ? "all 0.8s ease-out" : undefined,
          filter: getWinnerFilter(pokemonA?.id),
        }}
      >
        <PokemonCard
          pokemon={pokemonA}
          disabled={!!myVote || !isConnected || battleEnded}
          onVote={onVoteA}
          isWinner={winner === pokemonA?.id}
          votes={aVotes}
          percent={aPercent}
          showResults={!!myVote || battleEnded}
        />
      </div>

      <div
        className={`relative transition-all duration-600 ease-out ${getPokemonBClasses()}`}
        style={{
          transition: showWinnerAnimation ? "all 0.8s ease-out" : undefined,
          filter: getWinnerFilter(pokemonB?.id),
        }}
      >
        <PokemonCard
          pokemon={pokemonB}
          disabled={!!myVote || !isConnected || battleEnded}
          onVote={onVoteB}
          isWinner={winner === pokemonB?.id}
          votes={bVotes}
          percent={bPercent}
          showResults={!!myVote || battleEnded}
        />
      </div>
    </main>
  );
};

export default BattleArena;
