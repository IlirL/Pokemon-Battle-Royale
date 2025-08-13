import React from "react";

const WinnerCelebration = ({ celebrationEffect, winner, pokemonA, stats }) => {
  if (!celebrationEffect) return null;

  const isTie = stats.aVotes === stats.bVotes;

  return (
    <div>
      {isTie ? (
        <>
          <div className="absolute top-1/4 left-1/4 text-6xl animate-bounce text-yellow-500">
            🎉
          </div>
          <div className="absolute top-1/3 right-1/4 text-5xl animate-bounce animation-delay-200 text-blue-500">
            🎊
          </div>
          <div className="absolute top-2/3 left-1/3 text-4xl animate-bounce animation-delay-400 text-purple-500">
            ✨
          </div>
          <div className="absolute top-3/4 right-1/3 text-5xl animate-bounce animation-delay-600 text-green-500">
            🎉
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="text-4xl font-bold text-yellow-600 animate-pulse">
              TIE!
            </div>
          </div>
        </>
      ) : (
        <div
          className={`absolute ${winner === pokemonA?.id ? "left-0" : "right-0"} top-0 w-1/2 h-full`}
        >
          <div className="absolute top-1/4 left-1/4 text-6xl animate-bounce text-yellow-500">
            👑
          </div>
          <div className="absolute top-1/3 right-1/4 text-5xl animate-bounce animation-delay-200 text-gold-500">
            🏆
          </div>
          <div className="absolute top-2/3 left-1/3 text-4xl animate-bounce animation-delay-400 text-yellow-400">
            ⭐
          </div>
          <div className="absolute top-3/4 right-1/3 text-5xl animate-bounce animation-delay-600 text-yellow-500">
            🎉
          </div>
          <div className="absolute top-1/6 right-1/6 text-3xl animate-bounce animation-delay-800 text-amber-500">
            ✨
          </div>
        </div>
      )}
    </div>
  );
};

export default WinnerCelebration;
