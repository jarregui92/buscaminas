import { initGame } from './game.js';

document.addEventListener("DOMContentLoaded", () => {
    initGame();
    const resetButton = document.getElementById("reset");
    resetButton.addEventListener("click", initGame);
});
