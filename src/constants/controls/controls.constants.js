import { LEFT, RIGHT } from '../board/board.constants.js'

export const STEP_UP = { row: -1, column: 0 }
export const STEP_DOWN = { row: 1, column: 0 }
export const STEP_LEFT = { row: 0, column: LEFT }
export const STEP_RIGHT = { row: 0, column: RIGHT }

export const KEY_STEPS = {
  arrowup: STEP_UP,
  w: STEP_UP,
  arrowdown: STEP_DOWN,
  s: STEP_DOWN,
  arrowleft: STEP_LEFT,
  a: STEP_LEFT,
  arrowright: STEP_RIGHT,
  d: STEP_RIGHT
}

// How far a finger must move, in pixels, to count as a swipe.
export const SWIPE_DISTANCE = 24
