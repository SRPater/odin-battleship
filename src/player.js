import Gameboard from "../src/gameboard.js";

export default class Player {
  constructor(name, type = "human") {
    this.name = name;
    this.type = type;
    this.board = new Gameboard();
    this.moves = [];
  }

  attack(player, x, y) {
    let targetX = x;
    let targetY = y;

    if (targetX === undefined || targetY === undefined) {
      do {
        targetX = Math.floor(Math.random() * 10);
        targetY = Math.floor(Math.random() * 10);
      } while (this.moves.some(m => m.x === targetX && m.y === targetY));
    }

    this.moves.push({ x: targetX, y: targetY });
    return player.board.receiveAttack(targetX, targetY);
  }
}
