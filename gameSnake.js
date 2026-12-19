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

function resetGame(){}

function spawnItem(){}

function step(){}

function finishGame(mensaje){}

function draw(){}

function loop(timeS){}