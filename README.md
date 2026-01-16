# 🎮 Connect Four (Vier Gewinnt) Game Engine in TypeScript

A fully tested **Connect Four (Vier Gewinnt)** game engine implemented in TypeScript, focusing on **2D array manipulation**, **game logic**, and **test-driven development**.  
Developed as part of the Web Engineering 1 course, this project demonstrates clean state management, algorithmic thinking, and robust error handling.

---

## 📌 Project Description

This project implements the core logic of the classic **Connect Four** game for two players.  
The game board size is configurable, and all rules—including turn handling, move validation, win detection, and board state checks—are enforced programmatically.

---

## ✨ Features

- Configurable game board size (default: 7 × 6)
- Strongly typed board representation using TypeScript union types
- Automatic gravity-based stone placement
- Player turn validation
- Winner detection:
  - Horizontal
  - Vertical
  - Diagonal (both directions)
- Full-board detection
- Defensive programming with descriptive errors
- ≥95% automated test coverage with Jest

---

## 🧠 Technical Highlights

- Two-dimensional arrays (arrays of arrays)
- Type-safe modeling of game state (`Leer | Spieler`)
- Encapsulated board state with accessors
- Algorithmic winner detection using nested loops
- Functional array methods where loops are disallowed
- Test-driven development (TDD)

---

## 📂 Project Structure

```
/src
  └── VierGewinnt.ts

/tests
  ├── VierGewinnt.test.ts
  └── formalities.test.ts
```

---

## 🧩 Public API

- `constructor(sizeX?: number, sizeY?: number)`
- `get sizeX()` / `get sizeY()`
- `set(column: number, player: Spieler): boolean`
- `get(x: number, y: number): Leer | Spieler`
- `gewinner(): Spieler | undefined`
- `istVoll(): boolean`

---

## 🛠 Getting Started

```bash
npm install
npm test
npm run build
```

---

## 🧪 Testing & Coverage

- Comprehensive Jest test suite
- Covers edge cases and invalid input
- Enforced method signatures and structure
- ≥95% statement coverage

---

## 🧰 Tech Stack

- TypeScript
- Node.js
- Jest
