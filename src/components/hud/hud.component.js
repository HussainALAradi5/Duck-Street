const winScore = document.querySelector('#win')
const deathScore = document.querySelector('#death')
const darkModeButton = document.querySelector('#darkMode')
const levelButtons = document.querySelectorAll('[data-level]')

export const showScores = ({ wins, deaths }) => {
  winScore.textContent = wins
  deathScore.textContent = deaths
}

export const showLevel = (level) => {
  levelButtons.forEach((button) => {
    button.setAttribute('aria-pressed', Number(button.dataset.level) === level)
  })
}

export const toggleDarkMode = () => {
  const isDark = document.body.classList.toggle('dark')
  darkModeButton.textContent = isDark ? 'light mode' : 'dark mode'
}

export const onDarkModeClick = (handler) => {
  darkModeButton.addEventListener('click', handler)
}

export const onLevelClick = (handler) => {
  levelButtons.forEach((button) => {
    button.addEventListener('click', () => handler(Number(button.dataset.level)))
  })
}
