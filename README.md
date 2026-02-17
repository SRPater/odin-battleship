# Battleship

A JavaScript Battleship game built using **Test-Driven Development (TDD)**. This project is part of the The Odin Project curriculum.

## Features Implemented
- [x] **Ship Class**: Logic for tracking hits and determining sunk status.
- [x] **Gameboard Logic**: Handles ship placement, attack tracking (hits/misses), and "all sunk" detection.
- [x] **Player & CPU**: Human and computer players with automated move generation for the CPU.
- [x] **Game Controller**: Manages the game flow, turn-switching, and win-condition checks.
- [x] **Interactive UI**: DOM-based grids for Player and CPU with logic to accurately render hits and misses.
- [x] **Integrated Game Loop**: Sequential turn processing where the computer responds immediately to player moves.
- [x] **Full Test Suite**: Comprehensive testing using Jest for all core logic.

## Getting started
1. Clone the repo.
2. Run `npm install`.
3. Run `npm run build` to bundle the project.
4. Open `dist/index.html` in your browser.
5. Run `npm test` to see the core logic tests.

## Upcoming features
- [ ] **Interactive Ship Placements**: Allow players to place ships on the grid before starting.
