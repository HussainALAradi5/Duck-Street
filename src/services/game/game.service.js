import { placeDuck } from '../../components/duck/duck.component.js'
import { showLevel, showScores } from '../../components/hud/hud.component.js'
import {
  COLUMNS,
  START_COLUMN,
  START_ROW,
  WATER_ROW
} from '../../constants/board/board.constants.js'
import { LEVELS } from '../../constants/traffic/levels.constants.js'
import {
  hasVehicleAt,
  moveTraffic,
  resetTraffic
} from '../traffic/traffic.service.js'

const scores = { wins: 0, deaths: 0 }
let duck
let level
let trafficTimer

const putDuckAt = (position) => {
  duck = position
  placeDuck(duck)
}

const startRound = () => {
  const { lanes, tickMs } = LEVELS[level]
  clearInterval(trafficTimer)
  resetTraffic(lanes)
  putDuckAt({ row: START_ROW, column: START_COLUMN })
  trafficTimer = setInterval(runTraffic, tickMs)
}

const finishRound = (score) => {
  scores[score]++
  showScores(scores)
  startRound()
}

const checkHit = () => {
  if (hasVehicleAt(duck)) finishRound('deaths')
}

const runTraffic = () => {
  moveTraffic()
  checkHit()
}

export const moveDuck = (step) => {
  const row = duck.row + step.row
  const column = duck.column + step.column
  if (row > START_ROW || column < 1 || column > COLUMNS) return

  if (row === WATER_ROW) {
    finishRound('wins')
    return
  }

  putDuckAt({ row, column })
  checkHit()
}

export const selectLevel = (selectedLevel) => {
  level = selectedLevel
  showLevel(level)
  startRound()
}
