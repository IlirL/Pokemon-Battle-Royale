import React from "react";
export default function PokemonCard({
  pokemon,
  disabled,
  onVote,
  isWinner,
  votes,
  percent,
  showResults,
}) {
  if (!pokemon) return null;
  return (
    <div
      className={`p-4 rounded-xl border ${showResults && isWinner ? "ring-4 ring-green-200" : ""} bg-white`}
    >
      <div className="flex items-center space-x-4">
        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          className="w-28 h-28"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h2 className="capitalize text-xl font-semibold">{pokemon.name}</h2>
            <div className="text-sm text-gray-500">#{pokemon.id}</div>
          </div>
          <div className="text-sm text-gray-600 mt-1">
            Weight: {pokemon.weight}
          </div>
          <div className="text-sm text-gray-600">Height: {pokemon.height}</div>
          <div className="text-sm text-gray-600">
            Base XP: {pokemon.base_experience}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          className={`px-4 py-2 rounded-md font-medium ${disabled ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"}`}
          onClick={onVote}
          disabled={disabled}
        >
          {disabled ? "Thanks!" : "Vote"}
        </button>

        <div className="text-right">
          {showResults ? (
            <div className="text-sm text-gray-700">
              {votes} votes — {percent}%
            </div>
          ) : (
            <div className="text-sm text-gray-500">-- votes</div>
          )}
        </div>
      </div>

      {/* animated bar chart */}
      {}
      <div className="mt-3 bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className={`h-3 rounded-full transition-width duration-500 ease-out`}
          style={{
            width: `${showResults ? percent : 0}%`,
            background: isWinner ? "#34d399" : "#60a5fa",
          }}
        />
      </div>
    </div>
  );
}
