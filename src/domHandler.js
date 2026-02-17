export function renderBoard(player, attacker, containerId, onCellClick) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  const board = player.board;

  for (let i = 0; i < 100; i++) {
    const x = i % 10;
    const y = Math.floor(i / 10);

    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");

    const wasTargeted = attacker.moves.some(m => m.x === x && m.y === y);
    const shipAtCoord = board.grid[x][y];

    if (wasTargeted) {
      cellDiv.classList.add(shipAtCoord ? "hit" : "miss"); 
    } else if (player.type === "human" && shipAtCoord) {
      cellDiv.classList.add("ship");
    }

    if (player.type === "computer" && onCellClick && !wasTargeted) {
      cellDiv.addEventListener(
        "click",
        () => onCellClick(x, y),
        { once: true },
      );
    }

    container.appendChild(cellDiv);
  }
}
