import { useContext } from "react";
import { BattleDispatchContext } from "../context/BattleContext";
import { ACTIONS, WS_MESSAGE_TYPES } from "../constants/battleConstants";
import { fetchPokemon, randomId } from "../api/pokemonApi";
import { StorageService } from "../services/storageService";

export function useBattleActions() {
  const context = useContext(BattleDispatchContext);

  if (!context) {
    throw new Error("useBattleActions must be used within BattleProvider");
  }

  const { dispatch, ws, clientId } = context;

  // Load Pokemon pair
  const loadPair = async (pair) => {
    dispatch({ type: ACTIONS.SET_LOADING, loading: true });
    dispatch({ type: ACTIONS.SET_ERROR, error: null });

    try {
      const [a, b] = pair;
      const [pokemonA, pokemonB] = await Promise.all([
        fetchPokemon(a),
        fetchPokemon(b),
      ]);

      dispatch({
        type: ACTIONS.SET_POKEMON_DATA,
        pokemonA,
        pokemonB,
      });

      // Load persisted votes for this pair
      const votes = StorageService.getPairVotes(pokemonA.id, pokemonB.id);

      dispatch({
        type: ACTIONS.SET_PAIR,
        pair: [pokemonA.id, pokemonB.id],
        votes,
      });
    } catch (error) {
      console.error(error);
      dispatch({ type: ACTIONS.SET_ERROR, error: error.message });
    } finally {
      dispatch({ type: ACTIONS.SET_LOADING, loading: false });
    }
  };

  // Cast vote
  const castVote = (pokemonId) => {
    const existing = StorageService.getMyVote();
    if (existing) {
      if (existing === String(pokemonId)) return;
      alert(
        "You already voted in another tab. Multiple votes are not allowed.",
      );
      dispatch({ type: ACTIONS.SET_MY_VOTE, myVote: existing });
      return;
    }

    // Optimistic update
    dispatch({ type: ACTIONS.INCREMENT_VOTE, id: String(pokemonId) });

    // Persist my vote
    StorageService.setMyVote(pokemonId);
    dispatch({ type: ACTIONS.SET_MY_VOTE, myVote: String(pokemonId) });

    // Persist aggregate vote
    StorageService.incrementVote(pokemonId);

    // Broadcast via WebSocket
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: WS_MESSAGE_TYPES.VOTE,
          id: String(pokemonId),
          from: clientId,
          timestamp: Date.now(),
        }),
      );
    }
  };

  // New battle
  const newBattle = async () => {
    let a = randomId();
    let b = randomId();
    while (b === a) b = randomId();

    dispatch({ type: ACTIONS.SET_TRANSITIONING, transitioning: true });

    setTimeout(async () => {
      // Reset state
      StorageService.clearAll();
      dispatch({ type: ACTIONS.SET_MY_VOTE, myVote: null });

      await loadPair([a, b]);
      dispatch({ type: ACTIONS.SET_TRANSITIONING, transitioning: false });
    }, 420);
  };

  return { loadPair, castVote, newBattle };
}
