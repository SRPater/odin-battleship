import "./style.css";
import GameController from "./gameController.js";
import { renderBoard } from "./domHandler.js";

let game = new GameController("Player 1");

function updateUI() {
  const [player, cpu] = game.players;

  renderBoard(player, cpu, "player-board");
  renderBoard(cpu, player, "cpu-board", (x, y) => {
    game.playRound(x, y);
    updateUI();
    checkWinState();
  });
}

function checkWinState() {
  const [player, cpu] = game.players;
  if (cpu.board.allSunk()) {
    alert("VICTORY! All enemy ships sunk.");
  } else if (player.board.allSunk()) {
    alert("DEFEAT! Your fleet has been destroyed.");
  }
}

updateUI();

document.getElementById("restart-button").addEventListener("click", () => {
  game = new GameController("Player 1");
  updateUI();
});
