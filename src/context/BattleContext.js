import React, {
  createContext,
  useReducer,
  useEffect,
  useRef,
} from "react";
import { ACTIONS, initialState } from "../constants/battleConstants";
import { battleReducer } from "../reducers/battleReducer";
import { WebSocketService } from "../services/webSocketService";
import { StorageService } from "../services/storageService";

export const BattleContext = createContext();
export const BattleDispatchContext = createContext();

export function BattleProvider({ children }) {
  const [state, dispatch] = useReducer(battleReducer, initialState);
  const wsService = useRef(null);
  const clientIdRef = useRef(null);
  const wsRef = useRef(null);
  const stateRef = useRef(state);
  stateRef.current = state;
  useEffect(() => {
    const clientId = StorageService.getClientId();
    clientIdRef.current = clientId;

    const myVote = StorageService.getMyVote();
    if (myVote) {
      dispatch({ type: ACTIONS.SET_MY_VOTE, myVote });
    }
  }, []);

  useEffect(() => {
    if (!wsService.current) {
      wsService.current = new WebSocketService(dispatch, stateRef);
      wsRef.current = wsService.current.connect(clientIdRef.current);
    }

    const cleanupStorage = StorageService.setupStorageListener((e) => {
      if (e.key === "pokebattle_myvote") {
        dispatch({ type: ACTIONS.SET_MY_VOTE, myVote: e.newValue });
      }
      if (e.key === "pokebattle_votes") {
        const persisted = JSON.parse(e.newValue || "{}");
        const [aId, bId] = state.pair;
        if (aId && bId) {
          const votes = StorageService.getPairVotes(aId, bId);
          dispatch({ type: ACTIONS.SET_VOTES, votes });
        }
      }
    });

    return () => {
      wsService.current?.close();
      cleanupStorage();
    };
  }, []);

  return (
    <BattleContext.Provider value={state}>
      <BattleDispatchContext.Provider
        value={{
          dispatch,
          ws: wsRef.current,
          wsService: wsService.current,
          clientId: clientIdRef.current,
        }}
      >
        {children}
      </BattleDispatchContext.Provider>
    </BattleContext.Provider>
  );
}
