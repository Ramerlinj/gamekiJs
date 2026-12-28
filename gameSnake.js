const GRID_SIZE = 16
const TILE_SIZE = 30
let STEP_MS = 140;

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
let isPaused;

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

    hasStarted = false
    isGameOver = false
    isVictory = false
    item = spawnItem()
    lastStepTime = 0;
    lastFrameTime = 0;
    isPaused = false
    STEP_MS = 140;

    scoreEl.textContent = "0";
    timerEl.textContent = "0.0s";
    statusEl.textContent = "Presiona una flecha o W-A-S-D para iniciar";
}



function spawnItem() {

    const freeCells = [];

    for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {


            let position = {
                x: x,
                y: y
            }


            const occupied = snake.some(
                (segment) => segment.x === position.x && segment.y === position.y
            )
            if (!occupied) freeCells.push({ x, y })
        }

    }
    if (freeCells.length === 0) return null
    let index = Math.floor(Math.random() * freeCells.length)
    return freeCells[index]
}

function step() {
    direction = nextDirection;
    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    }

    if (head.x < 0 ||
        head.x >= GRID_SIZE ||
        head.y < 0 ||
        head.y >= GRID_SIZE
    ) {
        finishGame("HAs chocado con la pared")
        
        return
    }
    else if (snake.some(seg => seg.x === head.x && seg.y === head.y)) {
        finishGame("Te has chocado contigo mismo, cuidado!")
        
        return
    }

    snake.unshift(head)
    
    if (item && head.x === item.x && head.y === item.y) {
        STEP_MS = Math.max(40,STEP_MS -3)
        score++;
        scoreEl.textContent = score;
        item = spawnItem();
        
        if (!item) {
            isVictory = true
            finishGame("Has ganado! Has llenado toda la pantalla, Felicidades!!!")
            return
        }
    }
    else {
        snake.pop()
    }
}

function finishGame(mensaje) {
    isGameOver = true;
    statusEl.textContent = mensaje

}

function drawGrid() {

    ctx.strokeStyle = "rgba(12, 97, 216, 0.14)";
    ctx.lineWidth = 1;

    for (let i = 1; i < GRID_SIZE; i++) {

        const pos = i * TILE_SIZE;

        ctx.beginPath();

        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, canvas.height);

        ctx.stroke();

    }


    for (let i = 1; i < GRID_SIZE; i++) {

        const pos = i * TILE_SIZE;

        ctx.beginPath();

        ctx.moveTo(0, pos);
        ctx.lineTo(canvas.width, pos);

        ctx.stroke();

    }

}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    drawGrid()
    if (item) {
        ctx.fillStyle = "#f43f5e"

        ctx.fillRect(
            item.x * TILE_SIZE + 4,
            item.y * TILE_SIZE + 4,
            TILE_SIZE - 8,
            TILE_SIZE - 8
        )
    }

    snake.forEach((seg, index) => {
        ctx.fillStyle = index === 0 ? "#34d399" : "#10b981";
        ctx.fillRect(
            seg.x * TILE_SIZE + 2,
            seg.y * TILE_SIZE + 2,
            TILE_SIZE - 4,
            TILE_SIZE - 4
        )
    });

    if (isGameOver) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = isVictory ? "#fbbf24" : "#f87171";
        ctx.font = "bold 28px system-ui, sans-serif";
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.fillText(
            isVictory ? "¡VICTORIA!" : "GAME OVER",
            canvas.width / 2,
            canvas.height / 2
        );
    }

    if (isPaused) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle =  "#fbbf24"
        ctx.font = "bold 28px system-ui, sans-serif"
        ctx.textBaseline = "middle"
        ctx.textAlign = "center"
        ctx.fillText(
            isPaused ? "PAUSA" : "¡VICTORIA!",
            canvas.width / 2,
            canvas.height / 2
        );
    }
}

function loop(timeS) {
    if (lastFrameTime == 0) {
        lastFrameTime = timeS
    }
    const delta = timeS - lastFrameTime
    requestAnimationFrame(loop);

    if (hasStarted && !isGameOver && !isPaused) {
        elapsedSeconds += delta / 1000;
        timerEl.textContent = elapsedSeconds.toFixed(1) + "s"

        if (timeS - lastStepTime >= STEP_MS) {
            step();
            lastStepTime = timeS
        }
    } else {
        lastStepTime = timeS
    }

    draw();
    lastFrameTime = timeS
}

function toglePaused() {
    if (!hasStarted || isGameOver) return
    isPaused = !isPaused;
    StatusEl.textContent = isPaused ? "Juego en pausa" : "A jugar Yaa!"
}



restartBtn.addEventListener("click", () => {
    resetGame();
})


window.addEventListener("keydown", (event) => {
    const key = event.key.toLocaleLowerCase()
    let cand = null

    if (key === "arrowup" || key === "w") {
        cand ={ x: 0, y: -1 }

    }
    else if (key === "arrowdown" || key === "s") {
        cand = { x: 0, y: 1 }

    }
    else if (key === "arrowleft" || key === "a") {
        cand = { x: -1, y: 0 }

    }
    else if (key === "arrowright" || key === "d") {
        cand = { x: 1, y: 0 }

    }
    else if (key === "p" || key === " ") {
       event.preventDefault();  
       toglePaused()
       return
    }

    if (key.startsWith("arrow")) event.preventDefault();
    if (isGameOver || isPaused) return 

    if (!cand) return
    if (key.startsWith("arrow")) event.preventDefault();
    if (isGameOver) return
    if (cand.x === -direction.x && cand.y === -direction.y) return
    
    nextDirection = cand

    if (!hasStarted) {
        hasStarted = true;
        statusEl.textContent = "¡A jugar!"
    }

})

resetGame();
requestAnimationFrame(loop);