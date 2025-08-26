import { BOARD_SIZE, NUM_MINES } from './config.js';
import { generateBoard } from './board.js';
import { renderBoard, renderFlagsRemaining, revealCell, revealMines, updateTimer } from './ui.js';

let board;
let gameOver;
let flagsRemaining;
let timerInterval;
let seconds;

export function initGame() {
    gameOver = false;
    flagsRemaining = NUM_MINES;
    seconds = 0;
    board = generateBoard();
    renderBoard(board, handleButtonClick, handleButtonRightClick);
    renderFlagsRemaining(flagsRemaining);
    updateTimer(seconds);
    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        seconds++;
        updateTimer(seconds);
    }, 1000);
}

function handleButtonClick(event) {
    if (gameOver) {
        return;
    }
    const row = parseInt(event.target.dataset.row);
    const col = parseInt(event.target.dataset.col);
    const cell = board[row][col];

    if (cell.flagged) {
        return;
    }

    if (cell.mine) {
        gameOver = true;
        clearInterval(timerInterval);
        event.target.classList.add("mine");
        revealMines(board);

        Swal.fire({
            icon: 'error',
            title: '¡Perdiste!',
            text: 'Has pisado una mina.',
            confirmButtonText: 'Reintentar',
            showClass: {
                popup: 'animate__animated animate__fadeInDown'
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOutUp'
            }
        }).then(() => {
            initGame();
        });
    } else {
        revealCellRecursive(row, col);
        checkForWin();
    }
}

function handleButtonRightClick(event) {
    if (gameOver) {
        return;
    }
    event.preventDefault();

    const row = parseInt(event.target.dataset.row);
    const col = parseInt(event.target.dataset.col);
    const cell = board[row][col];

    if (!cell.revealed) {
        if (!cell.flagged && flagsRemaining > 0) {
            flagsRemaining--;
            event.target.classList.add("flagged");
            cell.flagged = true;

        } else if (cell.flagged) {
            flagsRemaining++;
            event.target.classList.remove("flagged");
            cell.flagged = false;
        }
        renderFlagsRemaining(flagsRemaining);
    }
}

function revealCellRecursive(row, col) {
    const cell = board[row][col];
    if (!cell.revealed && !cell.flagged) {
        cell.revealed = true;
        revealCell(row, col, cell);
        if (cell.count === 0) {
            for (let i = row - 1; i <= row + 1; i++) {
                for (let j = col - 1; j <= col + 1; j++) {
                    if (i >= 0 && i < BOARD_SIZE && j >= 0 && j < BOARD_SIZE) {
                        revealCellRecursive(i, j);
                    }
                }
            }
        }
    }
}

function checkForWin() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (!board[i][j].mine && !board[i][j].revealed) {
                return;
            }
        }
    }
    gameOver = true;
    clearInterval(timerInterval);
    revealMines(board);
    Swal.fire({
        icon: 'success',
        title: '¡Ganaste!',
        text: 'Has encontrado todas las minas.',
        confirmButtonText: 'Jugar de nuevo',
        showClass: {
            popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
        }
    }).then(() => {
        initGame();
    });
}
