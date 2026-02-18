export default class Gameboard {
  constructor() {
    this.grid = Array(10).fill(null).map(() => Array(10).fill(null));
    this.ships = [];
    this.missedAttacks = [];
  }

  placeShip(ship, x, y, isVertical) {
    if (!isVertical && x + ship.length > 10) return false;
    if (isVertical && y + ship.length > 10) return false;

    for (let i = 0; i < ship.length; i++) {
      const checkX = isVertical ? x : x + i;
      const checkY = isVertical ? y + i : y;
      if (this.grid[checkX][checkY]) return false;
    }

    for (let i = 0; i < ship.length; i++) {
      const placeX = isVertical ? x : x + i;
      const placeY = isVertical ? y + i : y;
      this.grid[placeX][placeY] = ship;
    }

    this.ships.push(ship);
    return true;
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
