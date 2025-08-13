import React, { useContext, useEffect } from "react";
import {
  BattleContext,
  BattleDispatchContext,
} from "../../context/BattleContext";
import {
  BATTLE_DURATION_SECONDS,
  DEFAULT_PAIR,
} from "../../constants/battleConstants";
import { useBattleTimer } from "../../hooks/useBattleTimer";
import { calculateVoteStats } from "../../utils/battleUtils";
import { useBattleActions } from "../../hooks/useBattleActions";
import { useBattleAnimations } from "../../hooks/useBattleAnimations";
import WinnerCelebration from "./BattleResults/WinnerCelebration";
import BattleHeader from "./BattleHeader/BattleHeader";
import BattleArena from "./BattleArena/BattleArena";
import BattleResults from "./BattleResults/BattleResults";
import BattleEndedPanel from "./BattleResults/BattleEndedPanel";
export default function PokemonBattleRoyale() {
  const {
    pair,
    votes,
    pokemonA,
    pokemonB,
    loading,
    error,
    transitioning,
    isConnected,
    myVote,
  } = useContext(BattleContext);

  const { wsService } = useContext(BattleDispatchContext);

  const { loadPair, castVote, newBattle } = useBattleActions();

  const { timeLeft, battleEnded, resetTimer, setBattleEnded } = useBattleTimer(
    BATTLE_DURATION_SECONDS,
    null,
    !loading && !transitioning && isConnected,
  );

  const {
    isClashing,
    clashEffect,
    showWinnerAnimation,
    celebrationEffect,
    stopClashAnimations,
    startWinnerCelebration,
    resetAnimations,
  } = useBattleAnimations(
    !loading && !transitioning && !battleEnded && isConnected,
  );

  useEffect(() => {
    loadPair(DEFAULT_PAIR);
  }, []);

  useEffect(() => {
    if (battleEnded) {
      stopClashAnimations();

      const stats = calculateVoteStats(votes, pair[0], pair[1]);
      if (stats.winner || stats.aVotes === stats.bVotes) {
        startWinnerCelebration();
      }

      if (wsService) {
        wsService.pauseSimulation();
      }
    }
  }, [battleEnded, wsService, votes, pair]);

  const handleNewBattle = () => {
    resetTimer();
    resetAnimations();

    if (wsService) {
      wsService.resumeSimulation();
    }
    newBattle();
  };

  const stats = calculateVoteStats(votes, pair[0], pair[1]);
  const { aVotes, bVotes, aPercent, bPercent, winner } = stats;

  return (
    <div className="min-h-screen bg-gradient-radial from-[#e1bee7] via-[#9c27b0] to-[#4a148c] p-6 flex items-start justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6 relative overflow-hidden">
        {/* Winner Celebration Effect */}
        <WinnerCelebration
          celebrationEffect={celebrationEffect}
          winner={winner}
          pokemonA={pokemonA}
          stats={stats}
        />

        <BattleHeader
          isConnected={isConnected}
          battleEnded={battleEnded}
          timeLeft={timeLeft}
        />

        {loading || transitioning ? (
          <div className="py-12 flex justify-center items-center">
            <div className="text-center">
              <div className="text-lg font-medium">
                {transitioning ? "Starting new battle..." : "Loading battle..."}
              </div>
              <div className="text-sm text-gray-500">Fetching Pokémon data</div>
              <div className="mt-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="text-red-600 text-center py-8">
            <div className="text-lg font-medium">Error: {error}</div>
            <button
              onClick={() => loadPair(DEFAULT_PAIR)}
              className="mt-2 px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <BattleArena
              pokemonA={pokemonA}
              pokemonB={pokemonB}
              isClashing={isClashing}
              showWinnerAnimation={showWinnerAnimation}
              clashEffect={clashEffect}
              winner={winner}
              stats={stats}
              myVote={myVote}
              isConnected={isConnected}
              battleEnded={battleEnded}
              onVoteA={() => castVote(pokemonA.id)}
              onVoteB={() => castVote(pokemonB.id)}
              aVotes={aVotes}
              bVotes={bVotes}
              aPercent={aPercent}
              bPercent={bPercent}
            />

            <BattleResults
              stats={stats}
              myVote={myVote}
              battleEnded={battleEnded}
              pokemonA={pokemonA}
              pokemonB={pokemonB}
              winner={winner}
            />

            <BattleEndedPanel
              battleEnded={battleEnded}
              onNewBattle={handleNewBattle}
              loading={loading}
              transitioning={transitioning}
            />
          </>
        )}
      </div>
    </div>
  );
}
