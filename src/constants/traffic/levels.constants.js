import { LEFT, RIGHT } from '../board/board.constants.js'
import { BUS, CAR, TAXI, TRUCK } from './vehicles.constants.js'

export const FIRST_LEVEL = 1

// Lanes run from the water down to the grass. A lane moves one column every
// `ticks` timer ticks, so a lower number is a faster lane.
export const LEVELS = {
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
