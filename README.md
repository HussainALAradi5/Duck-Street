# Duck Street

A small browser game inspired by Frogger. You are a duck who wants to reach the water: cross the street without getting hit by a car.

![Duck Street in light mode](./materials/images/Gameplay/light-mode.jpg)

![Duck Street in dark mode](./materials/images/Gameplay/dark-mode.jpg)

## How to play

Open `index.html` in a browser. There is nothing to install or build. You need a keyboard.

| Key                | Move  |
| ------------------ | ----- |
| `W` or arrow up    | up    |
| `S` or arrow down  | down  |
| `A` or arrow left  | left  |
| `D` or arrow right | right |

- Each key press moves the duck one step; holding a key does not repeat it.
- Reaching the water adds 1 to the winning score.
- Touching a car adds 1 to the death score.
- After either one, the duck goes back to the start and a new round begins.

## Levels

| Level | Cars                | Cars move every |
| ----- | ------------------- | --------------- |
| 1     | all drive left      | 1.5 seconds     |
| 2     | drive in both ways  | 1.5 seconds     |
| 3     | drive in both ways  | 1.25 seconds    |

## Features

- Three levels
- Random car colors
- Winning and death scores
- Dark mode

Future idea: random events, such as a bus or a bull.

## Built with

HTML, CSS and plain JavaScript.

| File                             | What it holds                   |
| -------------------------------- | ------------------------------- |
| `index.html`                     | the game page                   |
| `second.html`                    | the rules page                  |
| `script.js`                      | the game logic                  |
| `materials/style/style.css`      | the styles for both pages       |
| `materials/images/backgrounds/`  | the street and pond backgrounds |

## Author

Hussain Al Aradi, 5/5/2024

[Gmail](mailto:hussainAlAradi.ha@gmail.com) | [GitHub](https://github.com/HussainALAradi5) | [LinkedIn](https://www.linkedin.com/in/hussain-ahmed-ali-al-aradi-292182292/)

## Credits

- My instructors, and my colleagues Jasim Khalef, Abdulla Hisham, Yusif Zaman and other friends, who helped me with the CSS
- Inspired by the Frogger video game
- Car and duck pictures from Google
