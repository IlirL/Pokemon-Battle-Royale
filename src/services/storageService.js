import { STORAGE_KEYS } from "../constants/battleConstants";

export class StorageService {
  static getClientId() {
    const stored = localStorage.getItem(STORAGE_KEYS.CLIENT_ID);
    if (stored) return stored;

    const newId = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEYS.CLIENT_ID, newId);
    return newId;
  }

  // Vote management
  static getMyVote() {
    console.log("getting my vote");
    return localStorage.getItem(STORAGE_KEYS.MY_VOTE);
  }

  static setMyVote(pokemonId) {
    console.log("setting my vote");
    localStorage.setItem(STORAGE_KEYS.MY_VOTE, String(pokemonId));
  }

  static clearMyVote() {
    console.log("clearing my vote");
    localStorage.removeItem(STORAGE_KEYS.MY_VOTE);
  }

  // Aggregate votes management
  static getVotes() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.VOTES) || "{}");
  }

  static setVotes(votes) {
    console.log("setting vote");
    localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(votes));
  }

  static incrementVote(pokemonId) {
    const votes = this.getVotes();
    votes[String(pokemonId)] = (votes[String(pokemonId)] || 0) + 1;
    this.setVotes(votes);
    return votes;
  }

  static clearVotes() {
    localStorage.removeItem(STORAGE_KEYS.VOTES);
  }

  static clearAll() {
    console.log("clearing all");
    this.clearMyVote();
    this.clearVotes();
  }

  // Get votes for specific pair
  static getPairVotes(aId, bId) {
    const allVotes = this.getVotes();
    return {
      [aId]: allVotes[aId] || 0,
      [bId]: allVotes[bId] || 0,
    };
  }

  // Storage event listener setup
  static setupStorageListener(callback) {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEYS.MY_VOTE || e.key === STORAGE_KEYS.VOTES) {
        callback(e);
      }
    };

    window.addEventListener("storage", onStorage);

    // Return cleanup function
    return () => window.removeEventListener("storage", onStorage);
  }
}
