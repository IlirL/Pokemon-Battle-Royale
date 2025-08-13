import {
  WS_MESSAGE_TYPES,
  STORAGE_KEYS,
  SIMULATED_USERS,
} from "../constants/battleConstants";

export class WebSocketService {
  constructor(dispatch, stateRef) {
    this.dispatch = dispatch;
    this.stateRef = stateRef;
    this.clientId = null;
    this.simulationTimer = null;
    this.isPaused = false;
  }

  connect(clientId) {
    this.clientId = clientId;
    this.isPaused = false;
    setTimeout(() => this.handleOpen(), 200);

    return { close: this.close.bind(this) };
  }

  handleOpen() {
    this.dispatch({ type: "WS_CONNECTED" });

    this.send({
      type: WS_MESSAGE_TYPES.REQUEST_STATE,
      from: this.clientId,
      timestamp: Date.now(),
    });

    this.startSimulatedVoting();
  }

  processMessage(msg) {
    if (!msg || !msg.type) return;

    if (this.isPaused && msg.type === WS_MESSAGE_TYPES.SIMULATED_VOTE) {
      return;
    }
    switch (msg.type) {
      case WS_MESSAGE_TYPES.VOTE:
        this.handleVoteMessage(msg);
        break;
      case WS_MESSAGE_TYPES.STATE:
        this.handleStateMessage(msg);
        break;
      case WS_MESSAGE_TYPES.REQUEST_STATE:
        this.handleStateRequest(msg);
        break;
      case WS_MESSAGE_TYPES.SIMULATED_VOTE:
        this.handleSimulatedVote(msg);
        break;
    }
  }

  handleVoteMessage(msg) {
    const id = String(msg.id);
    this.dispatch({ type: "INCREMENT_VOTE", id });

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.VOTES) || "{}",
    );
    persisted[id] = (persisted[id] || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(persisted));
  }

  handleStateMessage(msg) {
    const votes = msg.votes || {};
    const [aId, bId] = this.stateRef.current.pair;
    if (aId && bId) {
      const pairVotes = { [aId]: votes[aId] || 0, [bId]: votes[bId] || 0 };
      this.dispatch({ type: "SET_VOTES", votes: pairVotes });

      const persisted = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.VOTES) || "{}",
      );
      persisted[aId] = pairVotes[aId];
      persisted[bId] = pairVotes[bId];
      localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(persisted));
    }
  }

  handleStateRequest(msg) {
    if (msg.from !== this.clientId) {
      const votesPersisted = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.VOTES) || "{}",
      );
      this.send({
        type: WS_MESSAGE_TYPES.STATE,
        votes: votesPersisted,
        from: this.clientId,
        timestamp: Date.now(),
      });
    }
  }

  handleSimulatedVote(msg) {
    const id = String(msg.id);
    this.dispatch({ type: "INCREMENT_VOTE", id });

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.VOTES) || "{}",
    );
    persisted[id] = (persisted[id] || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(persisted));
  }

  startSimulatedVoting() {
    const thisObject = this;
    if (this.simulationTimer) {
      clearTimeout(this.simulationTimer);
    }
    const simulate = () => {
      if (thisObject.isPaused) {
        console.log("Simulation paused, waiting...");
        this.simulationTimer = null;
        return;
      }

      if (!this.stateRef.current.isConnected) {
        if (!thisObject.isPaused) {
          this.simulationTimer = setTimeout(simulate, 1000);
        }
        return;
      }

      const [aId, bId] = this.stateRef.current.pair;
      if (!aId || !bId) {
        if (!thisObject.isPaused) {
          this.simulationTimer = setTimeout(simulate, 1000);
        }
        return;
      }

      const votesThisSecond = Math.floor(Math.random() * 4) + 1;

      for (let i = 0; i < votesThisSecond; i++) {
        const chosenId = Math.random() < 0.5 ? aId : bId;
        const randomUser =
          SIMULATED_USERS[Math.floor(Math.random() * SIMULATED_USERS.length)];

        this.processMessage({
          type: WS_MESSAGE_TYPES.SIMULATED_VOTE,
          id: chosenId,
          userId: randomUser,
          timestamp: Date.now(),
        });
      }

      if (!thisObject.isPaused) {
        this.simulationTimer = setTimeout(simulate, 1000);
      }
    };
    this.simulationTimer = setTimeout(simulate, 1000);
  }
  pauseSimulation() {
    this.isPaused = true;

    if (this.simulationTimer) {
      clearTimeout(this.simulationTimer);
      this.simulationTimer = null;
    }
  }

  resumeSimulation() {
    this.isPaused = false;

    if (!this.simulationTimer) {
      this.startSimulatedVoting();
    }
  }

  send(data) {
    this.processMessage(data);
  }

  close() {
    if (this.simulationTimer) clearTimeout(this.simulationTimer);
    this.simulationTimer = null;
    this.dispatch({ type: "WS_DISCONNECTED" });
  }
}
