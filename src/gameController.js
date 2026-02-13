import Player from "./player.js";

export default class GameController {
  constructor(playerName) {
    this.players = [
      new Player(playerName),
      new Player("CPU", "computer"),
    ];
    this.activePlayer = this.players[0];
  }

  getActivePlayer() {
    return this.activePlayer;
  }

  switchTurn() {
    this.activePlayer = this.activePlayer === this.players[0]
      ? this.players[1]
      : this.players[0];
  }

  playRound(x, y) {
    this.players[0].attack(this.players[1], x, y);
    if (this.players[1].board.allSunk()) return;

    this.switchTurn();
    this.players[1].attack(this.players[0]);

    if (!this.players[0].board.allSunk()) {
      this.switchTurn();
    }
  }
}
