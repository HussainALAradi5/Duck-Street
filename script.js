const COLUMNS = 8
const WATER_ROW = 1
const START_ROW = 7
const LANES = [2, 3, 4, 5, 6]
const CAR_COLORS = ['red', 'green', 'purple', 'blue']
const LEFT = -1
const RIGHT = 1

const LEVELS = {
  1: { stepMs: 1500, isTwoWay: false },
  2: { stepMs: 1500, isTwoWay: true },
  3: { stepMs: 1250, isTwoWay: true }
}

const MOVES = {
  arrowup: { row: -1, column: 0 },
  w: { row: -1, column: 0 },
  arrowdown: { row: 1, column: 0 },
  s: { row: 1, column: 0 },
  arrowleft: { row: 0, column: LEFT },
  a: { row: 0, column: LEFT },
  arrowright: { row: 0, column: RIGHT },
  d: { row: 0, column: RIGHT }
}

const board = document.querySelector('#board')
const winScore = document.querySelector('#win')
const deathScore = document.querySelector('#death')
const darkModeButton = document.querySelector('#darkMode')
const levelButtons = document.querySelectorAll('[data-level]')

const duck = {
  element: document.querySelector('#duck'),
  row: START_ROW,
  column: 1
}
let cars = []
let carTimer
let level
let wins = 0
let deaths = 0

const place = ({ element, row, column }) => {
  element.style.gridRow = row
  element.style.gridColumn = column
}

const createCar = (row) => {
  const direction = LEVELS[level].isTwoWay && row % 2 === 1 ? RIGHT : LEFT
  const color = CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)]
  const element = document.createElement('img')
  element.src = `./materials/images/${color}.png`
  element.alt = `${color} car`
  element.className = direction === LEFT ? 'car car-left' : 'car'

  const car = { element, row, column: direction === LEFT ? COLUMNS : 1, direction }
  place(car)
  board.append(element)
  return car
}

const startRound = () => {
  clearInterval(carTimer)
  cars.forEach(({ element }) => element.remove())
  cars = LANES.map(createCar)
  duck.row = START_ROW
  duck.column = 1
  place(duck)
  carTimer = setInterval(moveCars, LEVELS[level].stepMs)
}

const checkHit = () => {
  const isHit = cars.some(
    ({ row, column }) => row === duck.row && column === duck.column
  )
  if (!isHit) return

  deaths++
  deathScore.textContent = deaths
  startRound()
}

const moveCars = () => {
  cars.forEach((car) => {
    // Leaving one side of the street brings the car back on the other side.
    car.column = ((car.column - 1 + car.direction + COLUMNS) % COLUMNS) + 1
    place(car)
  })
  checkHit()
}

const moveDuck = (move) => {
  const row = duck.row + move.row
  const column = duck.column + move.column
  if (row > START_ROW || column < 1 || column > COLUMNS) return

  if (row === WATER_ROW) {
    wins++
    winScore.textContent = wins
    startRound()
    return
  }

  duck.row = row
  duck.column = column
  place(duck)
  checkHit()
}

const selectLevel = (selectedLevel) => {
  level = selectedLevel
  levelButtons.forEach((button) => {
    button.setAttribute('aria-pressed', Number(button.dataset.level) === level)
  })
  startRound()
}

document.addEventListener('keydown', (event) => {
  const move = MOVES[event.key.toLowerCase()]
  if (!move || event.ctrlKey || event.metaKey || event.altKey) return

  event.preventDefault()
  // One step per key press: holding a key must not rush the duck across.
  if (!event.repeat) moveDuck(move)
})

darkModeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark')
  darkModeButton.textContent = isDark ? 'light mode' : 'dark mode'
})

levelButtons.forEach((button) => {
  button.addEventListener('click', () => selectLevel(Number(button.dataset.level)))
})

selectLevel(1)
