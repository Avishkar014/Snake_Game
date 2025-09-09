const canvas = document.getElementById('gameCanvas')
const ctx = canvas.getContext('2d')
const scoreDisplay = document.getElementById('score-display')
const startBtn = document.getElementById('start-btn')
const restartBtn = document.getElementById('restart-btn')
const messageBox = document.getElementById('message-box')
const finalScoreDisplay = document.getElementById('final-score')

const TILE_SIZE = 20
const CANVAS_SIZE = 400
canvas.width = CANVAS_SIZE
canvas.height = CANVAS_SIZE

let snake = []
let food = {}
let direction = 'right'
let score = 0
let gameLoopId
let isGameRunning = false
let isGameOver = false
const gameSpeed = 300
let touchStartX = 0
let touchStartY = 0
let touchEndX = 0
let touchEndY = 0

function createFood() {
  food = {
    x: Math.floor(Math.random() * (CANVAS_SIZE / TILE_SIZE)),
    y: Math.floor(Math.random() * (CANVAS_SIZE / TILE_SIZE))
  }
}

function draw() {
  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
  ctx.fillStyle = '#22d3ee'
  snake.forEach(segment => {
    ctx.fillRect(segment.x * TILE_SIZE, segment.y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
  })
  ctx.fillStyle = '#ec4899'
  ctx.beginPath()
  ctx.arc(food.x * TILE_SIZE + TILE_SIZE / 2, food.y * TILE_SIZE + TILE_SIZE / 2, TILE_SIZE / 2, 0, 2 * Math.PI)
  ctx.fill()
}

function update() {
  const newHead = { x: snake[0].x, y: snake[0].y }
  if (direction === 'up') newHead.y--
  if (direction === 'down') newHead.y++
  if (direction === 'left') newHead.x--
  if (direction === 'right') newHead.x++

  snake.unshift(newHead)

  if (newHead.x === food.x && newHead.y === food.y) {
    score++
    scoreDisplay.textContent = score
    createFood()
  } else {
    snake.pop()
  }

  if (newHead.x < 0 || newHead.x >= CANVAS_SIZE / TILE_SIZE || newHead.y < 0 || newHead.y >= CANVAS_SIZE / TILE_SIZE) {
    endGame()
  }

  for (let i = 1; i < snake.length; i++) {
    if (newHead.x === snake[i].x && newHead.y === snake[i].y) {
      endGame()
      break
    }
  }
  draw()
}

function gameLoop() {
  if (!isGameOver) update()
}

function startGame() {
  if (isGameRunning) return
  snake = [{ x: 10, y: 10 }]
  createFood()
  direction = 'right'
  score = 0
  scoreDisplay.textContent = score
  isGameRunning = true
  isGameOver = false
  messageBox.style.display = 'none'
  startBtn.style.display = 'none'
  restartBtn.style.display = 'block'
  gameLoopId = setInterval(gameLoop, gameSpeed)
}

function endGame() {
  isGameRunning = false
  isGameOver = true
  clearInterval(gameLoopId)
  finalScoreDisplay.textContent = score
  messageBox.style.display = 'flex'
  restartBtn.textContent = 'Restart'
}

document.addEventListener('keydown', e => {
  if (!isGameRunning) return
  if (e.key === 'ArrowUp' && direction !== 'down') direction = 'up'
  if (e.key === 'ArrowDown' && direction !== 'up') direction = 'down'
  if (e.key === 'ArrowLeft' && direction !== 'right') direction = 'left'
  if (e.key === 'ArrowRight' && direction !== 'left') direction = 'right'
})

canvas.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
}, false)

canvas.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].clientX
  touchEndY = e.changedTouches[0].clientY
  handleGesture()
}, false)

function handleGesture() {
  if (!isGameRunning) return
  const dx = touchEndX - touchStartX
  const dy = touchEndY - touchStartY
  const horizontal = Math.abs(dx) > Math.abs(dy)
  if (horizontal) {
    if (dx > 0 && direction !== 'left') direction = 'right'
    else if (dx < 0 && direction !== 'right') direction = 'left'
  } else {
    if (dy > 0 && direction !== 'up') direction = 'down'
    else if (dy < 0 && direction !== 'down') direction = 'up'
  }
}

startBtn.addEventListener('click', startGame)
restartBtn.addEventListener('click', startGame)
