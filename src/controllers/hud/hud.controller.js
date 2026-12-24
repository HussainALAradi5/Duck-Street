import {
  onDarkModeClick,
  onLevelClick,
  toggleDarkMode
} from '../../components/hud/hud.component.js'
import { selectLevel } from '../../services/game/game.service.js'

export const listenToHud = () => {
  onDarkModeClick(toggleDarkMode)
  onLevelClick(selectLevel)
}
