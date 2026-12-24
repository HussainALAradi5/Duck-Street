const duckImage = document.querySelector('#duck')

export const placeDuck = ({ row, column }) => {
  duckImage.style.gridRow = row
  duckImage.style.gridColumn = column
}
