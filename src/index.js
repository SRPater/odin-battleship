import "./style.css";

import GameController from "./gameController.js";
import Ship from "./ship.js";

import { renderBoard } from "./domHandler.js";

let game = new GameController("Player 1");
let isPlacementPhase = true;
let isVertical = false;
const fleetToPlace = [5, 4, 3, 3, 2];
let currentShipIndex = 0;

function updateUI() {
  const [player, cpu] = game.players;
  const statusDisplay = document.getElementById("game-status");

  if (isPlacementPhase) {
    const currentLen = fleetToPlace[currentShipIndex];
    statusDisplay.textContent =
      `Place your ship (Length: ${currentLen}). ` +
      `Mode: ${isVertical ? "Vertical" : "Horizontal"}`;

    renderBoard(player, cpu, "player-board", (x, y) => {
      const success = player.board.placeShip(
        new Ship(currentLen),
        x,
        y,
        isVertical
      );

      if (success) {
        currentShipIndex++;

        if (currentShipIndex >= fleetToPlace.length) {
          isPlacementPhase = false;
          game.setupCPUShips();
          statusDisplay.textContent = "Battle Start! Attack the Enemy.";
        }

        updateUI();
      }
    });

    renderBoard(cpu, player, "cpu-board");
  } else {
    renderBoard(player, cpu, "player-board");
    renderBoard(cpu, player, "cpu-board", (x, y) => {
      game.playRound(x, y);
      updateUI();
      checkWinState();
    });
  }
}

function checkWinState() {
  const [player, cpu] = game.players;
  if (cpu.board.allSunk()) {
    alert("VICTORY! All enemy ships sunk.");
  } else if (player.board.allSunk()) {
    alert("DEFEAT! Your fleet has been destroyed.");
  }
}

function resetGame() {
  game = new GameController("Player 1");
  isPlacementPhase = true;
  currentShipIndex = 0;
  updateUI();
}

document.getElementById("restart-button").addEventListener("click", resetGame);

document.getElementById("rotate-button").addEventListener("click", () => {
  isVertical = !isVertical;
  updateUI();
});

updateUI();
