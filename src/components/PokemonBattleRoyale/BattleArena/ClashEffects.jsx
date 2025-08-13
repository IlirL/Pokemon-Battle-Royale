import React from "react";

const ClashEffects = ({ clashEffect }) => {
  if (!clashEffect) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-16 h-16 border-2 border-blue-300 rounded-full animate-ping opacity-50" />
      </div>
    </div>
  );
};

export default ClashEffects;
