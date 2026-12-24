import { KEY_STEPS } from '../../constants/controls/controls.constants.js'
import { moveDuck } from '../../services/game/game.service.js'

const handleKeyDown = (event) => {
  const step = KEY_STEPS[event.key.toLowerCase()]
  if (!step || event.ctrlKey || event.metaKey || event.altKey) return

  event.preventDefault()
  // One step per key press: holding a key must not rush the duck across.
  if (!event.repeat) moveDuck(step)
}

export const listenToKeyboard = () => {
  document.addEventListener('keydown', handleKeyDown)
}
