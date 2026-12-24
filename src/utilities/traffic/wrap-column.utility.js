import { COLUMNS } from '../../constants/board/board.constants.js'

// Brings a vehicle that left one side of the street back on the other side.
// Long vehicles drive in from outside the board, so their columns start below 1.
export const wrapColumn = (column, length) => {
  const first = 2 - length
  const total = COLUMNS + length - 1
  return ((column - first + total) % total) + first
}
