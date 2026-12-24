import {
  STEP_DOWN,
  STEP_LEFT,
  STEP_RIGHT,
  STEP_UP,
  SWIPE_DISTANCE
} from '../../constants/controls/controls.constants.js'
import { moveDuck } from '../../services/game/game.service.js'

let swipeStart = null

const getSwipeStep = (x, y) => {
  if (Math.abs(x) > Math.abs(y)) return x > 0 ? STEP_RIGHT : STEP_LEFT
  return y > 0 ? STEP_DOWN : STEP_UP
}

const startSwipe = (event) => {
  if (!event.isPrimary || event.pointerType === 'mouse') return
  swipeStart = { x: event.clientX, y: event.clientY }
}

const followSwipe = (event) => {
  if (!event.isPrimary || !swipeStart) return

  const x = event.clientX - swipeStart.x
  const y = event.clientY - swipeStart.y
  if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE_DISTANCE) return

  // One step per swipe, like one step per key press.
  endSwipe()
  moveDuck(getSwipeStep(x, y))
}

const endSwipe = () => {
  swipeStart = null
}

export const listenToSwipes = () => {
  document.addEventListener('pointerdown', startSwipe)
  document.addEventListener('pointermove', followSwipe)
  document.addEventListener('pointerup', endSwipe)
  document.addEventListener('pointercancel', endSwipe)
}
