import Player from "./player.js";
import Ship from "./ship.js";

export default class GameController {
  constructor(playerName) {
    this.players = [
      new Player(playerName),
      new Player("CPU", "computer"),
    ];
    this.activePlayer = this.players[0];

    this._setupInitialShips();
  }

  _setupInitialShips() {
    const humanBoard = this.players[0].board;
    const cpuBoard = this.players[1].board;

    humanBoard.placeShip(new Ship(5), 1, 1, false);
    humanBoard.placeShip(new Ship(4), 7, 2, true);
    humanBoard.placeShip(new Ship(3), 2, 5, false);
    humanBoard.placeShip(new Ship(3), 5, 6, true);
    humanBoard.placeShip(new Ship(2), 0, 8, false);

    cpuBoard.placeShip(new Ship(5), 0, 3, true);
    cpuBoard.placeShip(new Ship(4), 4, 1, false);
    cpuBoard.placeShip(new Ship(3), 8, 5, true);
    cpuBoard.placeShip(new Ship(3), 2, 8, false);
    cpuBoard.placeShip(new Ship(2), 6, 7, false);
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
