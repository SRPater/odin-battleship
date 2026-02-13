import Gameboard from "../src/gameboard.js";
import Ship from "../src/ship.js";

describe("Gameboard class", () => {
  test("places ship at specific coordinates", () => {
    const board = new Gameboard();
    const ship = new Ship(3);
    board.placeShip(ship, 0, 0, false); // horizontal at 0,0

    // We expect the attack at 0,0 to hit that ship
    expect(board.receiveAttack(0, 0)).toBe(true);
  });

  test("places ship of length 3 horizontally", () => {
    const board = new Gameboard();
    const ship = new Ship(3);
    board.placeShip(ship, 0, 0, false); // horizontal

    expect(board.receiveAttack(0, 0)).toBe(true);
    expect(board.receiveAttack(1, 0)).toBe(true);
    expect(board.receiveAttack(2, 0)).toBe(true);
  });

  test("places ship of length 3 vertically", () => {
    const board = new Gameboard();
    const ship = new Ship(3);
    board.placeShip(ship, 0, 0, true); // vertical

    expect(board.receiveAttack(0, 0)).toBe(true);
    expect(board.receiveAttack(0, 1)).toBe(true);
    expect(board.receiveAttack(0, 2)).toBe(true);
  });

  test("records missed attacks", () => {
    const board = new Gameboard();
    board.receiveAttack(5, 5);

    expect(board.missedAttacks).toContainEqual({ x: 5, y: 5 });
  });

  test("reports true when all ships are sunk", () => {
    const board = new Gameboard();
    const ship1 = new Ship(1);
    const ship2 = new Ship(1);

    board.placeShip(ship1, 0, 0, false);
    board.placeShip(ship2, 5, 5, false);

    board.receiveAttack(0, 0); // ship1 hit
    board.receiveAttack(5, 5); // ship2 hit

    expect(board.allSunk()).toBe(true);
  });

  test("reports false when some ships are still afloat", () => {
    const board = new Gameboard();
    const ship1 = new Ship(1);
    const ship2 = new Ship(2);

    board.placeShip(ship1, 0, 0, false);
    board.placeShip(ship2, 2, 2, false);

    board.receiveAttack(0, 0); // ship1 sunk
    // ship2 is hit once but has length 2, so not sunk
    board.receiveAttack(2, 2);

    expect(board.allSunk()).toBe(false);
  });
});
