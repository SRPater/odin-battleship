import GameController from "../src/gameController.js";
import Ship from "../src/ship.js";

describe("GameController class", () => {
  test("initializes with two players", () => {
    const game = new GameController("Odin");

    expect(game.players[0].name).toBe("Odin");
    expect(game.players[0].type).toBe("human");

    expect(game.players[1].name).toBe("CPU");
    expect(game.players[1].type).toBe("computer");
  });

  test("initializes with the first player as active player", () => {
    const game = new GameController("Odin");
    expect(game.getActivePlayer()).toBe(game.players[0]);
  });

  test("switches the active player", () => {
    const game = new GameController("Odin");
    const player1 = game.players[0];
    const player2 = game.players[1];

    expect(game.getActivePlayer()).toBe(player1);
    game.switchTurn();
    expect(game.getActivePlayer()).toBe(player2);
    game.switchTurn();
    expect(game.getActivePlayer()).toBe(player1);
  });

  test("playRound records human attack and triggers automatic computer attack", () => {
    const game = new GameController("Odin");
    const human = game.players[0];
    const computer = game.players[1];

    computer.board.placeShip(new Ship(3), 0, 0, false);
    human.board.placeShip(new Ship(3), 0, 0, false);

    game.playRound(2, 2);

    expect(human.moves).toContainEqual({ x: 2, y: 2 });
    expect(computer.moves.length).toBe(1);
    expect(game.getActivePlayer()).toBe(human);
  });

  test("human winning stops the round immediately", () => {
    const game = new GameController("Odin");
    const human = game.players[0];
    const computer = game.players[1];

    computer.board.allSunk = () => true;

    game.playRound(1, 1);

    expect(human.moves.length).toBe(1);
    expect(computer.moves.length).toBe(0);
    expect(game.getActivePlayer()).toBe(human);
  });

  test("computer winning stops the turn switch", () => {
    const game = new GameController("Odin");
    const human = game.players[0];
    const computer = game.players[1];

    computer.board.allSunk = () => false;
    human.board.allSunk = () => true;

    game.playRound(1, 1);

    expect(computer.moves.length).toBe(1);
    expect(game.getActivePlayer()).toBe(computer);
  });
});
