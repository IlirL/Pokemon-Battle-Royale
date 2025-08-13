import { ACTIONS } from "../constants/battleConstants";

export function battleReducer(state, action) {
  switch (action.type) {
    case ACTIONS.WS_CONNECTED:
      return { ...state, isConnected: true };

    case ACTIONS.WS_DISCONNECTED:
      return { ...state, isConnected: false };

    case ACTIONS.SET_PAIR:
      return {
        ...state,
        pair: action.pair,
        votes: action.votes || {},
      };

    case ACTIONS.SET_VOTES:
      return { ...state, votes: action.votes };

    case ACTIONS.INCREMENT_VOTE:
      return {
        ...state,
        votes: {
          ...state.votes,
          [action.id]: (state.votes[action.id] || 0) + 1,
        },
      };

    case ACTIONS.SET_POKEMON_DATA:
      return {
        ...state,
        pokemonA: action.pokemonA,
        pokemonB: action.pokemonB,
      };

    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.loading };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.error };

    case ACTIONS.SET_TRANSITIONING:
      return { ...state, transitioning: action.transitioning };

    case ACTIONS.SET_MY_VOTE:
      return { ...state, myVote: action.myVote };

    case ACTIONS.RESET_VOTES:
      const [aId, bId] = state.pair;
      return {
        ...state,
        votes: { [aId]: 0, [bId]: 0 },
        myVote: null,
      };

    default:
      return state;
  }
}
