# ChessMaster – Chess.com-Inspired Homepage

A responsive homepage inspired by the Chess.com layout, built with plain HTML, CSS and JavaScript. No frameworks, templates or website builders were used.

## Sections
1. **Navigation bar** – logo, links, Log In and Sign Up buttons, mobile hamburger menu.
2. **Hero** – heading, tagline, animated player counter, Play Now button.
3. **Game preview** – chessboard image (`images/chess-assets/board.svg`).
4. **Features** – cards for Play Online, Puzzles, Lessons and Tournaments.
5. **Call to action** – Create Free Account button that opens the sign-up dialog.
6. **Footer** – site links, social icons and copyright year.

## Interactive features
- Mobile menu toggles open and closed, and closes when a link is tapped.
- Active navigation link updates while scrolling.
- Play Now shows a searching message, then a match-found message.
- Log In and Sign Up open a modal with validation, Escape to close, and focus trapped inside.
- Feature card buttons show messages when clicked.
- Toast notifications appear for all actions.

## Project structure
```
Chess_Homepage_YourName/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── chess-assets/
│       └── board.svg
└── README.md
```

## How to run
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/Chess_Homepage_YourName.git
   cd Chess_Homepage_YourName
   ```
2. Open `index.html` in a browser, or serve the folder:
   ```bash
   python -m http.server 8000
   ```
   Then visit http://localhost:8000.

No installation or build step is needed.

## Technologies
- HTML5 semantic elements
- CSS3: Flexbox, Grid, media queries, keyframe animations, hover transitions
- Vanilla JavaScript: DOM manipulation, event listeners, form validation

## Screenshots
- `screenshots/desktop.png`
- `screenshots/mobile.png`
