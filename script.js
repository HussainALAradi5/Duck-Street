const COLUMNS = 8
const WATER_ROW = 1
const START_ROW = 7
const CAR_COLORS = ['red', 'green', 'purple', 'blue']
const LEFT = -1
const RIGHT = 1

const CAR = { name: 'car', length: 1 } // Cars get a random color.
const TAXI = { name: 'taxi', length: 1, image: 'taxi.svg' }
const TRUCK = { name: 'truck', length: 2, image: 'truck.svg' }
const BUS = { name: 'bus', length: 2, image: 'bus.svg' }

// Lanes run from the water down to the grass. A lane moves one column every
// `ticks` timer ticks, so a lower number is a faster lane.
const LEVELS = {
  1: {
    tickMs: 1500,
    lanes: [
      { type: CAR, count: 1, direction: LEFT, ticks: 1 },
      { type: CAR, count: 1, direction: LEFT, ticks: 1 },
      { type: CAR, count: 1, direction: LEFT, ticks: 1 },
      { type: CAR, count: 1, direction: LEFT, ticks: 1 },
      { type: CAR, count: 1, direction: LEFT, ticks: 1 }
    ]
  },
  2: {
    tickMs: 400,
    lanes: [
      { type: CAR, count: 2, direction: LEFT, ticks: 3 },
      { type: TRUCK, count: 1, direction: RIGHT, ticks: 4 },
      { type: TAXI, count: 1, direction: LEFT, ticks: 2 },
      { type: TRUCK, count: 1, direction: RIGHT, ticks: 4 },
      { type: CAR, count: 2, direction: LEFT, ticks: 3 }
    ]
  },
  3: {
    tickMs: 500,
    lanes: [
      { type: CAR, count: 2, direction: LEFT, ticks: 2 },
      { type: BUS, count: 2, direction: RIGHT, ticks: 3 },
      { type: CAR, count: 1, direction: LEFT, ticks: 1 },
      { type: BUS, count: 2, direction: RIGHT, ticks: 3 },
      { type: CAR, count: 2, direction: LEFT, ticks: 2 }
    ]
  }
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
let vehicles = []
let trafficTimer
let tick = 0
let level
let wins = 0
let deaths = 0

const placeDuck = () => {
  duck.element.style.gridRow = duck.row
  duck.element.style.gridColumn = duck.column
}

const placeVehicle = ({ element, column }) => {
  element.style.setProperty('--column', column)
}

const randomCarImage = () =>
  `${CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)]}.png`

// Long vehicles drive in from outside the board, so their columns start below 1.
const wrapColumn = (column, length) => {
  const first = 2 - length
  const total = COLUMNS + length - 1
  return ((column - first + total) % total) + first
}

const createVehicle = (lane, row, index) => {
  const { type, count, direction, ticks } = lane
  const spacing = Math.floor(COLUMNS / count)
  const start = direction === LEFT ? COLUMNS : 1
  const element = document.createElement('img')
  element.src = `./materials/images/${type.image ?? randomCarImage()}`
  element.alt = type.name
  element.className = 'vehicle'
  element.classList.toggle('vehicle-left', direction === LEFT)
  element.classList.toggle('vehicle-long', type.length > 1)
  element.style.gridRow = `${row} / ${row + 1}`
  element.style.setProperty('--length', type.length)

  const column = wrapColumn(start + direction * index * spacing, type.length)
  const vehicle = { element, row, column, length: type.length, direction, ticks }
  placeVehicle(vehicle)
  board.append(element)
  return vehicle
}

const createLane = (lane, index) =>
  Array.from({ length: lane.count }, (_, vehicleIndex) =>
    createVehicle(lane, WATER_ROW + 1 + index, vehicleIndex)
  )

const startRound = () => {
  const { lanes, tickMs } = LEVELS[level]
  clearInterval(trafficTimer)
  vehicles.forEach(({ element }) => element.remove())
  vehicles = lanes.flatMap(createLane)
  tick = 0
  duck.row = START_ROW
  duck.column = 1
  placeDuck()
  trafficTimer = setInterval(moveTraffic, tickMs)
}

const checkHit = () => {
  const isHit = vehicles.some(
    ({ row, column, length }) =>
      row === duck.row && duck.column >= column && duck.column < column + length
  )
  if (!isHit) return

  deaths++
  deathScore.textContent = deaths
  startRound()
}

const moveTraffic = () => {
  tick++
  vehicles
    .filter(({ ticks }) => tick % ticks === 0)
    .forEach((vehicle) => {
      vehicle.column = wrapColumn(
        vehicle.column + vehicle.direction,
        vehicle.length
      )
      placeVehicle(vehicle)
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
  placeDuck()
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
