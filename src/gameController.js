import Player from "./player.js";
import Ship from "./ship.js";

export default class GameController {
  constructor(playerName) {
    this.players = [
      new Player(playerName),
      new Player("CPU", "computer"),
    ];
    this.activePlayer = this.players[0];
  }

  setupCPUShips() {
    const cpuBoard = this.players[1].board;
    const lengths = [5, 4, 3, 3, 2];

    lengths.forEach(len => {
      let placed = false;
      
      while (!placed) {
        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);
        const vertical = Math.random() > 0.5;
        if (cpuBoard.placeShip(new Ship(len), x, y, vertical)) placed = true;
      }
    });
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
