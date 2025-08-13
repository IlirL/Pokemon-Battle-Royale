import React from "react";

const ConnectionStatus = ({ isConnected, battleEnded }) => {
  const getConnectionStatus = () => ({
    text: battleEnded
      ? "Battle Ended"
      : isConnected
        ? "Connected"
        : "Disconnected",
    color: battleEnded
      ? "text-yellow-600"
      : isConnected
        ? "text-green-600"
        : "text-red-600",
    icon: battleEnded ? "⏰" : isConnected ? "🟢" : "🔴",
  });

  const status = getConnectionStatus();

  return (
    <div className="text-sm">
      <span className="text-gray-500">Status: </span>
      <span className={`font-medium ${status.color}`}>
        {status.icon} {status.text}
      </span>
    </div>
  );
};

export default ConnectionStatus;
