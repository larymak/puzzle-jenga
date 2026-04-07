# Puzzle Jenga — CLAUDE.md

Project context and conventions for AI-assisted development.

## What this is

**Puzzle Jenga: Escape Learning Edition** — a web-based educational game where players answer questions to remove blocks from a 2D Jenga tower. Designed for students aged 10–25. Built for fun and learning simultaneously.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Astro 4 (static output) |
| UI / Interactivity | React 18 (`client:load` island) |
| Package manager | **pnpm** — always use `pnpm`, never `npm` or `yarn` |
| Styling | Plain CSS in `src/styles/global.css` — FreeCodeCamp design system |
| Audio | Web Audio API (synthesized, no audio files) — `src/lib/sounds.ts` |
| Type safety | TypeScript (strict) |
| Deployment | Vercel (static) |

## Design system — FreeCodeCamp tokens

All colours and spacing must come from these tokens (defined in `global.css :root`):

```
--fcc-navy:       #0a0a23   ← primary background
--fcc-navy-mid:   #1b1b32   ← card / panel background
--fcc-navy-light: #2a2a4a   ← hover background
--fcc-border:     #3b3b4f   ← borders
--fcc-yellow:     #f1be32   ← primary accent (also the block colour)
--fcc-green-bright: #45e3a8 ← success / Easy colour
--fcc-red-bright: #ff4040   ← error / Professional colour
--fcc-purple:     #da8bff   ← Tech topic colour
--fcc-blue:       #99c9ff   ← Social topic colour
--fcc-white:      #ffffff
--fcc-muted:      #858591   ← secondary text
```

Font: **Lato** (loaded from Google Fonts in `index.astro`).

Do not introduce new colour values. Map any new UI to the existing tokens.

## Project structure

```
puzzle-jenga/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Game.tsx              ← root orchestrator; handles phases + sound wiring
│   │   ├── TopicSelector.tsx     ← homepage / topic picker
│   │   ├── DifficultySelector.tsx← difficulty picker (Easy/Intermediate/Hard/Professional)
│   │   ├── JengaTower.tsx        ← 2D tower render + block grid
│   │   ├── QuestionModal.tsx     ← free-text OR multiple-choice modal
│   │   ├── HUD.tsx               ← sidebar: score, lives, progress, mute
│   │   ├── GameResult.tsx        ← win/lose screen + next-level progression
│   │   ├── AnimatedBackground.tsx← floating block shapes on homepage
│   │   └── Toast.tsx             ← adaptive-difficulty notifications
│   ├── data/
│   │   ├── questions.ts          ← 84-question bank + getRandomQuestion + generateChoices
│   │   └── levels.ts             ← difficulty configs, topic metadata, progression map
│   ├── hooks/
│   │   └── useGameState.ts       ← all game logic / state machine
│   ├── lib/
│   │   └── sounds.ts             ← Web Audio API sound engine (singleton)
│   ├── types/
│   │   └── index.ts              ← all shared TypeScript types
│   ├── styles/
│   │   └── global.css            ← single stylesheet, all styles here
│   └── pages/
│       └── index.astro           ← HTML shell, font import, mounts <Game client:load>
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Key files to know

### `src/data/questions.ts`
Contains the full question bank. To add a question:
```ts
{
  id: 85,                         // must be unique, increment from last
  topic: 'math',                  // 'math' | 'science' | 'social' | 'tech'
  difficulty: 'easy',             // 'easy' | 'medium' | 'hard'
  question: 'What is 2 + 2?',
  answer: '4',                    // canonical answer (used in choice generation)
  acceptedAnswers: ['4'],         // all accepted strings (normalised on comparison)
  hint: 'Count on your fingers.', // shown when hint is requested
},
```
`checkAnswer()` normalises input (trim + lowercase + collapse spaces) before comparing.
`generateChoices()` picks 3 distractors from the same topic, shuffles all 4.

### `src/data/levels.ts`
Difficulty configs live here. `GAME_DIFFICULTY_CONFIGS` drives lives, blocks-to-win, hints, score multiplier, and whether multiple-choice is used. `DIFFICULTY_PROGRESSION` drives the auto-advance after winning.

### `src/hooks/useGameState.ts`
The single source of truth. Exports one hook: `useGameState()`. All game logic lives here — do not add gameplay logic in components. Components call actions and render state.

### `src/lib/sounds.ts`
Singleton sound engine. Call `playSound('correct')` anywhere client-side. Call `setSoundMuted(true)` to mute. Never create an `AudioContext` outside this file.

### `src/styles/global.css`
All styles in one file, organised by section comments. No CSS modules, no Tailwind. Add new styles at the end of the relevant section.

## Game mechanics

### Phases (GamePhase)
```
topic-select → difficulty-select → playing → won | lost
```

### Difficulty levels (GameDifficulty)
| Level | Lives | Blocks to win | Answer format | Score multiplier |
|---|---|---|---|---|
| Easy | 3 | 10 | Free text | 1× |
| Intermediate | 3 | 14 | Free text | 1.5× |
| Hard | 2 | 18 | Multiple choice (4 options) | 2× |
| Professional | 1 | 24 | Multiple choice (4 options) | 3× |

### Adaptive question difficulty
Within a game, question difficulty (easy/medium/hard) adapts automatically:
- 2 consecutive correct → harder questions
- 2 consecutive wrong → easier questions (unless Professional, which locks at hard)

### Scoring
`points = (SCORE_MAP[questionDifficulty] − hintPenalty) × scoreMultiplier`  
Minimum 5 points per block. Best score persisted to `localStorage` key `puzzle-jenga-best-score`.

### Level progression
After winning: Easy → Intermediate → Hard → Professional. GameResult shows a one-click "Try [next]" button. Winning Professional shows the Champion screen.

## Development commands

```bash
pnpm dev       # start dev server at http://localhost:4321
pnpm build     # production build to dist/
pnpm preview   # preview the production build locally
```

## Adding a new topic

1. Add the key to `Topic` in `src/types/index.ts`
2. Add metadata to `TOPIC_META` in `src/data/levels.ts`
3. Add questions (min 6 per difficulty level) to `src/data/questions.ts`

## Conventions

- All interactive components are React (`.tsx`). Astro pages are shells only.
- State lives in `useGameState`. Components receive props and call callbacks.
- Sounds are fire-and-forget: call `playSound()` before or after a state action, never inside `setState`.
- Animations are CSS-only (keyframes in `global.css`). Do not import animation libraries.
- Do not add dependencies without a strong reason. The project intentionally has zero runtime dependencies beyond Astro and React.
