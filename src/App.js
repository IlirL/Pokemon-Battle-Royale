import React from "react";
import { BattleProvider } from "./context/BattleContext";
import PokemonBattleRoyaleLanding from "./components/PokemonBattleRoyale/PokemonBattleRoyaleLanding";

function App() {
  return (
    <BattleProvider>
      <PokemonBattleRoyaleLanding />
    </BattleProvider>
  );
}

export default App;
