import React from "react";

const BattleEndedPanel = ({
  battleEnded,
  onNewBattle,
  loading,
  transitioning,
}) => {
  if (!battleEnded) return null;

  return (
    <div className="text-center mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
      <div className="text-lg font-bold text-yellow-800">⏰ Battle Ended!</div>
      <div className="text-sm text-yellow-700 mt-1">
        Time's up! Final results are shown above.
      </div>
      <button
        onClick={onNewBattle}
        className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors"
        disabled={loading || transitioning}
      >
        Start New Battle
      </button>
    </div>
  );
};

export default BattleEndedPanel;
