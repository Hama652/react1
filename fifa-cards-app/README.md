FIFA Player Cards (React)

What I added:
- `src/players.js` — array of player objects (at least 4 players).
- `src/Player.js` — `Player` component using `react-bootstrap` Card, destructured props, default props, inline styling, and a small form to change the player's photo URL.
- `src/PlayersList.js` — maps the players array and renders `Player` components (uses spread operator).
- `src/App.js`, `src/index.js`, `src/index.css`

Quick setup (if you don't have a project yet):

1. Create a new app with create-react-app:

```bash
npx create-react-app fifa-cards
cd fifa-cards
```

2. Install `react-bootstrap`:

```bash
npm install react-bootstrap bootstrap
```

3. Replace the contents of the `src/` folder in your new app with the files in this directory (or copy these files into `src/`).

4. Start the dev server:

```bash
npm start
```

Notes for beginners:
- Open `src/players.js` to change player details or image URLs.
- On each card you can paste a new image URL into the input and click "Change Photo" to update the card image live.
