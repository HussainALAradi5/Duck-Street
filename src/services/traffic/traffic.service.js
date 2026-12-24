import {
  addVehicleImage,
  placeVehicle
} from '../../components/traffic/vehicle.component.js'
import {
  COLUMNS,
  LEFT,
  WATER_ROW
} from '../../constants/board/board.constants.js'
import { wrapColumn } from '../../utilities/traffic/wrap-column.utility.js'

let vehicles = []
let tick = 0

const createVehicle = (lane, row, index) => {
  const { type, count, direction, ticks } = lane
  const spacing = Math.floor(COLUMNS / count)
  const start = direction === LEFT ? COLUMNS : 1
  const vehicle = {
    image: addVehicleImage({ type, row, direction }),
    row,
    column: wrapColumn(start + direction * index * spacing, type.length),
    length: type.length,
    direction,
    ticks
  }
  placeVehicle(vehicle)
  return vehicle
}

const createLane = (lane, laneIndex) =>
  Array.from({ length: lane.count }, (_, index) =>
    createVehicle(lane, WATER_ROW + 1 + laneIndex, index)
  )

export const resetTraffic = (lanes) => {
  vehicles.forEach(({ image }) => image.remove())
  vehicles = lanes.flatMap(createLane)
  tick = 0
}

export const moveTraffic = () => {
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
}

export const hasVehicleAt = (position) =>
  vehicles.some(
    ({ row, column, length }) =>
      row === position.row &&
      position.column >= column &&
      position.column < column + length
  )
