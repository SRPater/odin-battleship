import Player from "../src/player.js";
import Gameboard from "../src/gameboard.js";
import Ship from "../src/ship.js";

describe("Player class", () => {
  test("initializes with name, type, and gameboard", () => {
    const player = new Player("Odin", "human");

    expect(player.name).toBe("Odin");
    expect(player.type).toBe("human");
    expect(player.board).toBeInstanceOf(Gameboard);
  });

  test("can attack opponent with specific coordinates", () => {
    const human = new Player("Odin", "human");
    const computer = new Player("CPU", "computer");
    const isHit = human.attack(computer, 2, 2);

    expect(isHit).toBe(false);
    expect(computer.board.missedAttacks).toContainEqual({ x: 2, y: 2});
  });

  test("can land a hit on opponent ship", () => {
    const human = new Player("Odin", "human");
    const computer = new Player("CPU", "computer");
    const ship = new Ship(1);

    computer.board.placeShip(ship, 0, 0, false);

    const isHit = human.attack(computer, 0, 0);

    expect(isHit).toBe(true);
    expect(ship.hits).toBe(1);
  });

  test("randomly attacks opponent when no coordinates are provided", () => {
    const computer = new Player("CPU", "computer");
    const human = new Player("Odin", "human");
    const isHit = computer.attack(human);

    expect(isHit).toBe(false);
    expect(human.board.missedAttacks.length).toBe(1);
  });

  test("computer does not attack the same coordinates twice", () => {
    const computer = new Player("CPU", "computer");
    const human = new Player("Odin", "human");

    for (let x = 0; x < 10; x++) {
      for (let y = 0; y < 10; y++) {
        if (x === 9 && y === 9) continue;
        computer.moves.push({ x, y });
      }
    }

    const isHit = computer.attack(human);

    expect(isHit).toBe(false);
    expect(human.board.missedAttacks).toContainEqual({ x: 9, y: 9 });
    expect(human.board.missedAttacks.length).toBe(1);
  });
});
