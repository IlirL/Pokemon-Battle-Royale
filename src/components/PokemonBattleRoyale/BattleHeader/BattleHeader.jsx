import React from "react";
import ConnectionStatus from "./ConnectionStatus";
import BattleTimer from "../BattleTimer/BattleTimer";

const BattleHeader = ({ isConnected, battleEnded, timeLeft }) => {
  return (
    <header className="flex items-center justify-between mb-4 relative z-20">
      <div>
        <h1 className="text-2xl font-bold">Pokémon Battle Royale</h1>
        <ConnectionStatus isConnected={isConnected} battleEnded={battleEnded} />
      </div>

      <BattleTimer timeLeft={timeLeft} battleEnded={battleEnded} />
    </header>
  );
};

export default BattleHeader;
