// Action types
export const ACTIONS = {
  WS_CONNECTED: "WS_CONNECTED",
  WS_DISCONNECTED: "WS_DISCONNECTED",
  SET_PAIR: "SET_PAIR",
  SET_VOTES: "SET_VOTES",
  INCREMENT_VOTE: "INCREMENT_VOTE",
  SET_POKEMON_DATA: "SET_POKEMON_DATA",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  SET_TRANSITIONING: "SET_TRANSITIONING",
  SET_MY_VOTE: "SET_MY_VOTE",
  RESET_VOTES: "RESET_VOTES",
};

// Initial state
export const initialState = {
  pair: [1, 25], // Bulbasaur vs Pikachu
  votes: {},
  pokemonA: null,
  pokemonB: null,
  loading: true,
  error: null,
  transitioning: false,
  isConnected: false,
  myVote: null,
  clientId: null,
};

// WebSocket message types
export const WS_MESSAGE_TYPES = {
  VOTE: "vote",
  STATE: "state",
  REQUEST_STATE: "request_state",
  SIMULATED_VOTE: "simulated_vote",
  NEW_BATTLE: "new_battle",
};

// Local storage keys
export const STORAGE_KEYS = {
  CLIENT_ID: "pokebattle_clientId",
  MY_VOTE: "pokebattle_myvote",
  VOTES: "pokebattle_votes",
};

// Default Pokemon pair
export const DEFAULT_PAIR = [1, 25];

// Simulated users for fake voting
export const SIMULATED_USERS = [
  "ash_ketchum",
  "misty_waterflower",
  "brock_harrison",
  "team_rocket_jessie",
  "professor_oak",
  "gary_oak",
  "pokemon_trainer_red",
  "elite_four_lance",
];

export const battlePhases = {
  INTRO: "INTRO",
  READY: "READY",
  GO: "GO",
  GAME: "GAME",
};

export const BATTLE_DURATION_SECONDS = 10;
