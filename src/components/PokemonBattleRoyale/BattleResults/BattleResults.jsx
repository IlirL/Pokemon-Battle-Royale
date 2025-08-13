import React from "react";
import { getWinnerText } from "../../../utils/battleUtils";

const BattleResults = ({
  stats,
  myVote,
  battleEnded,
  pokemonA,
  pokemonB,
  winner,
}) => {
  const { total, aPercent } = stats;

  return (
    <div className="md:col-span-2 mt-4 relative z-20">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-gray-600">
          Total votes: {battleEnded || myVote ? total : "--"}
        </div>
        <div className="text-sm text-gray-600">
          Your vote:{" "}
          {myVote
            ? pokemonA?.id == myVote
              ? pokemonA.name
              : pokemonB.name
            : "—"}
        </div>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
        <div
          className="h-6 rounded-full transition-all duration-600 ease-out"
          style={{
            width: `${myVote || battleEnded ? aPercent : 0}%`,
            background:
              winner === pokemonA?.id
                ? "linear-gradient(90deg,#34d399,#06b6d4)"
                : "#93c5fd",
          }}
        />
      </div>

      {battleEnded && (
        <div className="text-center mt-2 text-lg font-bold">
          {winner ? (
            <span className="text-green-600">
              {getWinnerText(winner, pokemonA, pokemonB)}
            </span>
          ) : stats.aVotes === stats.bVotes ? (
            <span className="text-yellow-600">
              🤝 It's a Tie! Both Pokémon fought valiantly!
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default BattleResults;
