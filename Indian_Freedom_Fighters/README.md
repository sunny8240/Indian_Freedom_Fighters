# Indian Freedom Fighters

> A small, frontend-only website that honors India's freedom fighters with profiles, an interactive quiz, and a clean responsive UI.

## Overview

This project is a plain HTML/CSS/JavaScript single-page-style site (no build tools) that showcases biographies of Indian freedom fighters, provides a searchable directory, and includes a quiz to test users' knowledge. The app stores a simple authentication state in `localStorage` so logged-in users can take the quiz and track results locally.

## Features

- Responsive, accessible UI with a hero section and card-based layout
- Dedicated profile page for each freedom fighter (image, bio, contributions, quotes)
- Search/filter fighters by name, title, or description
- Interactive 10-question quiz with instant feedback and score
- Simple login/register flow using `localStorage` (no backend)
- No external dependencies — works in any modern browser

## Tech

- HTML5
- CSS3 (Grid, Flexbox, CSS variables)
- Vanilla JavaScript (ES6+) — split into `data.js` (content) and `app.js` (logic)

## Quick start

1. Clone or download the project files to a folder.
2. Open `index.html` in your browser (double-click or right-click → Open with...).

No build, node, or package manager required.

## How to use

- Home: Intro and featured fighters.
- Fighters: Browse all fighters and use the search box to filter results.
- Fighter detail: Click "Learn More" on any card to view the full biography, contributions, and quotes.
- Quiz: Requires login/register. Answer the 10 multiple-choice questions, submit each answer for instant feedback, then view your final score.

## Project structure

Root files:

- `index.html` — main HTML page and container for dynamic content
- `styles.css` — all styling, layout, loader animations, and responsive rules
- `data.js` — structured arrays: `freedomFighters` and `quizQuestions` (primary content)
- `app.js` — application logic, routing, rendering, quiz, auth, and search
- `assect/` — image assets (logo and fighter images)
- `FILE-STRUCTURE.txt` — human-friendly diagram and notes about the project

Key data shapes (in `data.js`):

- freedomFighters: array of objects: { id, name, title, born, died, image, shortDescription, fullDescription, contributions[], quotes[], achievements[] }
- quizQuestions: array of objects: { id, question, options[], correctAnswer, explanation }

## Customization & Extending

- Add or edit fighter profiles in `data.js` — the UI renders from that file.
- Add/remove quiz questions in `data.js`.
- Tweak styles and theme in `styles.css` (color variables at the top of the file).
- Adjust the loader duration in `app.js` (currently 3000ms in `initLoader`).

## Notes & limitations

- This project is frontend-only; there is no backend. Authentication and scores are stored in `localStorage` for demo purposes only.
- Images referenced in `data.js` live in `assect/`. If an image is missing the UI falls back to an external placeholder.

## Contributing

Small contributions are welcome:

1. Edit `data.js` to add or correct fighter data.
2. Improve accessibility or responsive behavior in `styles.css`.
3. Open issues or send patches for bug fixes.

If you want a full contributor guide or tests added, I can help scaffold that.

## License

Add your preferred license (e.g., MIT) here. Currently unlicensed.

## Credits

Built with ❤️ — inspired by the lives of India's freedom fighters. See `FILE-STRUCTURE.txt` for a detailed diagram of the app.

---

If you'd like, I can also:

- Add screenshots to the README (drop images into `assect/`),
- Add a short demo GIF, or
- Create a CONTRIBUTING.md and a simple `LICENSE` file.

Let me know which extras you'd like and I will add them.
