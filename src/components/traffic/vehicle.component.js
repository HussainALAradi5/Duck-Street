import { LEFT } from '../../constants/board/board.constants.js'

const board = document.querySelector('#board')

const pickRandom = (items) => items[Math.floor(Math.random() * items.length)]

export const addVehicleImage = ({ type, row, direction }) => {
  const image = document.createElement('img')
  image.src = `./materials/images/vehicles/${pickRandom(type.images)}`
  image.alt = type.name
  image.className = 'vehicle'
  image.classList.toggle('vehicle-left', direction === LEFT)
  image.classList.toggle('vehicle-long', type.length > 1)
  image.style.gridRow = `${row} / ${row + 1}`
  image.style.setProperty('--length', type.length)
  board.append(image)
  return image
}

export const placeVehicle = ({ image, column }) => {
  image.style.setProperty('--column', column)
}
