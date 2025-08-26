import { BOARD_SIZE, NUM_MINES } from './config.js';

export function generateBoard() {
    const board = [];
    // Create empty board
    for (let i = 0; i < BOARD_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            board[i][j] = {
                mine: false,
                revealed: false,
                flagged: false,
                count: 0
            };
        }
    }

    // Place mines randomly
    let numMinesPlaced = 0;
    while (numMinesPlaced < NUM_MINES) {
        const row = Math.floor(Math.random() * BOARD_SIZE);
        const col = Math.floor(Math.random() * BOARD_SIZE);
        if (!board[row][col].mine) {
            board[row][col].mine = true;
            numMinesPlaced++;
        }
    }

    // Count adjacent mines
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (!board[i][j].mine) {
                let count = 0;
                for (let k = i - 1; k <= i + 1; k++) {
                    for (let l = j - 1; l <= j + 1; l++) {
                        if (k >= 0 && k < BOARD_SIZE && l >= 0 && l < BOARD_SIZE && board[k][l].mine) {
                            count++;
                        }
                    }
                }
                board[i][j].count = count;
            }
        }
    }
    return board;
}
