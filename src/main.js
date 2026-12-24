import { FIRST_LEVEL } from './constants/traffic/levels.constants.js'
import { listenToKeyboard } from './controllers/controls/keyboard.controller.js'
import { listenToSwipes } from './controllers/controls/swipe.controller.js'
import { listenToHud } from './controllers/hud/hud.controller.js'
import { selectLevel } from './services/game/game.service.js'

listenToKeyboard()
listenToSwipes()
listenToHud()
selectLevel(FIRST_LEVEL)
