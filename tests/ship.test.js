import Ship from "../src/ship.js";

describe("Ship class", () => {
  test("initializes with length and zero hits", () => {
    const battleship = new Ship(4);
    expect(battleship.length).toBe(4);
    expect(battleship.hits).toBe(0);
  });

  test("hit() increases the number of hits", () => {
    const destroyer = new Ship(2);
    destroyer.hit();
    expect(destroyer.hits).toBe(1);
  });

  test("hit() does not increment hits if ship is already sunk", () => {
    const tinyShip = new Ship(1);
    tinyShip.hit();
    tinyShip.hit();
    expect(tinyShip.hits).toBe(1);
  });

  test("isSunk() returns true when hits equal length", () => {
    const submarine = new Ship(3);
    submarine.hit();
    submarine.hit();
    submarine.hit();
    expect(submarine.isSunk()).toBe(true);
  });

  test("isSunk() returns fales when hits are less than length", () => {
    const patrolBoat = new Ship(2);
    patrolBoat.hit();
    expect(patrolBoat.isSunk()).toBe(false);
  });
});
