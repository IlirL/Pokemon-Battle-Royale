import React from "react";

const BattleTimer = ({ timeLeft, battleEnded }) => {
  const formatTime = (seconds) => `${seconds}s`;

  const getTimerClass = (seconds) => {
    if (seconds <= 5) {
      return "text-red-600 font-bold";
    } else if (seconds <= 10) {
      return "text-yellow-600 font-semibold";
    }
    return "text-blue-600";
  };

  return (
    <div className="text-center">
      <div className={`text-3xl font-mono ${getTimerClass(timeLeft)}`}>
        {formatTime(timeLeft)}
      </div>
      <div className="text-xs text-gray-500">
        {battleEnded ? "Time's up!" : "Time remaining"}
      </div>
    </div>
  );
};

export default BattleTimer;
