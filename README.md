# Jeopardy Game

A browser-based Jeopardy-style game built with React, TypeScript, and Vite. Set up teams, play through a customizable clue board, track scores, and finish with Final Jeopardy.

The app starts with a fictional sample game so it can be tried without adding personal game content.

## Features

- Six categories of clues with point values
- Adjustable player count and editable player or team names
- Score tracking, answer reveals, and Daily Doubles
- Final Jeopardy and winner reveal
- Game state saved in the browser with local storage
- Sample game content kept separate from the game interface

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To check the project:

```sh
npm run lint
npm run build
```

## Use your own game content

The default board is in `src/data/exampleGame.json`. It demonstrates the JSON structure used by the app: a game `title`, a `categories` array, and each category's `id`, `name`, and `questions`. Each question has an `id`, `value`, `clue`, and `answer`; optional fields such as `funFact` and `isDailyDouble` are also supported.

To keep personal quizzes out of version control, JSON files in `src/data/` other than `exampleGame.json` and host reference sheets named `HostReferenceSheet*.md` are ignored by Git. Keep private game files local and update the import in `src/data/jeopardyData.ts` when using one.
