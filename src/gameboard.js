export default class Gameboard {
  constructor() {
    this.grid = Array(10).fill(null).map(() => Array(10).fill(null));
    this.ships = [];
    this.missedAttacks = [];
  }

  placeShip(ship, x, y, isVertical) {
    for (let i = 0; i < ship.length; i++) {
      if (!isVertical) {
        this.grid[x + i][y] = ship;
      } else {
        this.grid[x][y + i] = ship;
      }
    }

    this.ships.push(ship);
  }

  receiveAttack(x, y) {
    if (this.grid[x][y]) {
      this.grid[x][y].hit();
      return true;
    }

    this.missedAttacks.push({ x, y });
    return false;
  }

  allSunk() {
    return this.ships.every((ship) => ship.isSunk());
  }
}
