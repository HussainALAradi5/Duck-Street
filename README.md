# Duck Street

A small browser game inspired by Frogger. You are a duck who wants to reach the water: cross the street without getting hit by the traffic.

**[Play Duck Street](https://hussainalaradi5.github.io/Duck-Street/)**

![Duck Street in light mode](./materials/images/screenshots/light-mode.jpg)

![Duck Street in dark mode](./materials/images/screenshots/dark-mode.jpg)

## How to play

[Play it online](https://hussainalaradi5.github.io/Duck-Street/).

| Key                | Move  |
| ------------------ | ----- |
| `W` or arrow up    | up    |
| `S` or arrow down  | down  |
| `A` or arrow left  | left  |
| `D` or arrow right | right |

On a phone or tablet, swipe anywhere on the page in the direction you want to go.

- Each key press or swipe moves the duck one step; holding does not repeat it.
- Reaching the water adds 1 to the winning score.
- Touching a car, taxi, truck or bus adds 1 to the death score.
- After either one, the duck goes back to the start and a new round begins.

## Levels

| Level | Traffic                                                                                   |
| ----- | ----------------------------------------------------------------------------------------- |
| 1     | One car in every lane, all driving left at the same slow speed                            |
| 2     | Two-way street with more cars, slow long trucks and a fast taxi                           |
| 3     | Two-way street with two long buses in each bus lane, faster cars and one very fast car    |

Trucks and buses take up two columns, so they are harder to get around. Each level's lanes are listed in `src/constants/traffic/levels.constants.js`.

## Features

- Three levels with different traffic
- Random car colors
- Winning and death scores
- Dark mode
- Keyboard and swipe controls
- Layout that fits phones, tablets and large screens

Future idea: random events, such as a bull.

## Built with

HTML, CSS and plain JavaScript.

| Path                     | What it holds                                            |
| ------------------------ | -------------------------------------------------------- |
| `index.html`             | the game page                                            |
| `rules.html`             | the rules page                                           |
| `src/main.js`            | starts the game                                          |
| `src/constants/`         | board size, levels, vehicles and controls                |
| `src/services/`          | the game rules and the traffic                           |
| `src/components/`        | what is drawn: duck, vehicles, scores and buttons        |
| `src/controllers/`       | keyboard, swipe and button input                         |
| `src/utilities/`         | small helpers                                            |
| `materials/style/`       | styles: shared, game, HUD and rules page                 |
| `materials/images/`      | backgrounds, duck, vehicles and screenshots              |

## Run it on your computer

The code uses JavaScript modules, which browsers only load from a web server, so double-clicking `index.html` does not work. With [Python](https://www.python.org) installed, run this in the project folder and open <http://localhost:8000>:

```
python -m http.server 8000
```

The Live Server extension for VS Code works too.

## Author

Hussain Al Aradi, 5/5/2024

[Gmail](mailto:hussainAlAradi.ha@gmail.com) | [GitHub](https://github.com/HussainALAradi5) | [LinkedIn](https://www.linkedin.com/in/hussain-ahmed-ali-al-aradi-292182292/)

## Credits

- My instructors, and my colleagues Jasim Khalef, Abdulla Hisham, Yusif Zaman and other friends, who helped me with the CSS
- Inspired by the Frogger video game
- Car and duck pictures from Google
