const GRID_SIZE = 16
const TILE_SIZE = 30
const STEP_MS = 140;

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let snake;
let direction;
let nextDirection;
let item;
let score;
let elapsedSeconds;
let hasStarted;
let isGameOver;
let isVictory;
let lastStepTime;
let lastFrameTime;

function resetGame() {
    snake = [
        { x: 3, y: 4 },
        { x: 2, y: 4 },
        { x: 1, y: 4 }
    ];

    score = 0;
    elapsedSeconds = 0;
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };

    hasStarted = false;
    isGameOver = false;
    isVictory = false;
    item = null
    lastStepTime = 0;
    lastFrameTime = 0;

    scoreEl.textContent = "0";
    timerEl.textContent = "0.0s";
    statusEl.textContent = "Presiona una flecha o W-A-S-D para iniciar";
}

function spawnItem() {

    const freeCells = [];

    // TU TRABAJO:

    // 1. Recorrer todas las filas y columnas.
    for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {

            // 4. Seleccionar una posición aleatoria.

            let position = {
                x: x,
                y: y
            }

            // 2. Comprobar si cada posición está ocupada
            // por algún segmento de snake.
            const occupied = snake.some(
                (segment) => segment.x === position.x && segment.y === position.y
            )
            // 3. Guardar las posiciones libres.
            if (!occupied) freeCells.push({ x, y })
        }

    }
    if (freeCells.length === 0) return null
    let index =Math.floor(Math.random() * freeCells.length)
    return freeCells[index]
}

function step() { }

function finishGame(mensaje) { }

function draw() { }

function loop(timeS) { }