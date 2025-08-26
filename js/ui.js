import { BOARD_SIZE } from './config.js';

export function renderBoard(board, handleButtonClick, handleButtonRightClick) {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            const button = document.createElement("button");
            button.dataset.row = i;
            button.dataset.col = j;
            button.addEventListener("click", handleButtonClick);
            button.addEventListener("contextmenu", handleButtonRightClick);
            boardDiv.appendChild(button);
        }
    }
}

export function renderFlagsRemaining(flagsRemaining) {
    const flagsRemainingDiv = document.getElementById("flags-remaining");
    flagsRemainingDiv.innerText = `Banderas: ${flagsRemaining}`;
}

export function revealCell(row, col, cell) {
    const button = document.querySelector(`[data-row='${row}'][data-col='${col}']`);
    button.classList.add("revealed");
    if (cell.count > 0) {
        button.innerText = cell.count;
    }
}

export function revealMines(board) {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j].mine) {
                const button = document.querySelector(`[data-row='${i}'][data-col='${j}']`);
                button.classList.add("mine");
            }
        }
    }
}

export function updateTimer(seconds) {
    const timerDiv = document.getElementById("timer");
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    timerDiv.innerText = `${minutes}:${secs}`;
}
