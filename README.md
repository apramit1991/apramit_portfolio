# Apramit Portfolio

A Vite + React app. The front end is Skein: four screens that all come out of one orb.

- `src/skein/stage.jsx`: the screens, their addresses and the movement between them
- `src/skein/chat.jsx`, `case-study.jsx`, `pieces.jsx`, `orb.js`: what each screen is made of
- `src/styles/skein.css`: colours, type and layout
- `src/data/`: every word, number and answer. Edit content here
- `api/chat.js`: the Gemini fallback for questions with no prepared answer

`classic.html` is the previous portfolio and keeps its own code in `legacy/` and `src/pages/home-page.jsx`.

## Start local server

Open PowerShell in the project folder:

```powershell
cd c:\Users\aaa\Desktop\magneto\apramit_portfolio
```

Install dependencies:

```powershell
cmd /c npm install
```

Start the Vite dev server:

```powershell
cmd /c npm run dev -- --host 127.0.0.1 --port 5173
```

Open the site in your browser:

`http://127.0.0.1:5173`

## Production build

```powershell
cmd /c npm run build
```

## Stop the server

Press `Ctrl + C` in the PowerShell window where the dev server is running.
