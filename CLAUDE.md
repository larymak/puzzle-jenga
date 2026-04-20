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
--fcc-orange:     #ff9933   ← streak / Master rank colour
--fcc-white:      #ffffff
--fcc-muted:      #858591   ← secondary text
```

Fonts: **Lato** + **Space Mono** (both loaded from Google Fonts in `index.astro`). Space Mono is used for monospace section labels (`// Comment style`).

Do not introduce new colour values. Map any new UI to the existing tokens.

## Project structure

```
puzzle-jenga/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Game.tsx              ← root orchestrator; handles phases, sound wiring, tower fall
│   │   ├── TopicSelector.tsx     ← homepage / topic picker (FCC two-column hero)
│   │   ├── DifficultySelector.tsx← difficulty picker (Easy/Intermediate/Hard/Professional)
│   │   ├── MultiplayerSetup.tsx  ← 2-player hot-seat name/topic/difficulty setup
│   │   ├── StudyMode.tsx         ← flash-card study mode (All/Easy/Medium/Hard/Shuffle/Daily)
│   │   ├── JengaTower.tsx        ← 2D tower render + block grid + fall animation
│   │   ├── QuestionModal.tsx     ← free-text OR multiple-choice modal + timer + power-ups
│   │   ├── HUD.tsx               ← sidebar: score, lives, progress, power-up status, block history
│   │   ├── GameResult.tsx        ← win/lose screen + XP bar animation + achievements
│   │   ├── AnimatedBackground.tsx← floating block shapes on homepage
│   │   └── Toast.tsx             ← adaptive-difficulty / multiplayer turn notifications
│   ├── data/
│   │   ├── questions.ts          ← 198-question bank + helpers (getRandomQuestion, generateChoices,
│   │   │                            getDailyStudySet, shuffleQuestions)
│   │   └── levels.ts             ← difficulty configs, topic metadata, XP titles, achievements,
│   │                                power-up unlock thresholds, progression map
│   ├── hooks/
│   │   └── useGameState.ts       ← all game logic / state machine
│   ├── lib/
│   │   ├── sounds.ts             ← Web Audio API sound engine (singleton)
│   │   └── persistence.ts        ← all localStorage: best score, XP, streak, daily record,
│   │                                achievements, daily challenge seed
│   ├── types/
│   │   └── index.ts              ← all shared TypeScript types
│   ├── styles/
│   │   └── global.css            ← single stylesheet, all styles here
│   └── pages/
│       └── index.astro           ← HTML shell, font imports, mounts <Game client:load>
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Key files to know

### `src/data/questions.ts`
Contains the full question bank (198 questions across 7 topics × 3 difficulties). To add a question:
```ts
{
  id: 199,                        // must be unique, increment from last
  topic: 'history',               // see Topic type for all valid values
  difficulty: 'easy',             // 'easy' | 'medium' | 'hard'
  question: 'Who built the pyramids?',
  answer: 'ancient egyptians',
  acceptedAnswers: ['ancient egyptians', 'egyptians'],
  hint: 'They lived along the Nile.',
  explanation: 'One-line fact shown after answering — optional but encouraged.',
},
```
- `checkAnswer()` normalises input (trim + lowercase + collapse spaces) before comparing.
- `generateChoices()` picks 3 distractors using 4-priority sampling (same-topic+same-diff first).
- `getDailyStudySet(topic)` returns 15 deterministically shuffled questions for today's date.
- `shuffleQuestions(arr)` returns a random-order copy.

### `src/data/levels.ts`
- `GAME_DIFFICULTY_CONFIGS` — drives lives, blocks-to-win, timer, hints, score multiplier, MC mode.
- `TOPIC_META` — icon, label, description, colour for each topic.
- `XP_TITLES` — 5 rank tiers (Beginner → Solver → Strategist → Master → Architect).
- `ACHIEVEMENTS` — 9 achievement definitions (id, title, description, icon).
- `POWERUP_UNLOCKS` — XP thresholds for Extra Life (100), 50/50 (300), Freeze Timer (700).
- `DIFFICULTY_PROGRESSION` — auto-advance map after winning.

### `src/lib/persistence.ts`
All localStorage is centralised here. Keys:
- `puzzle-jenga-best-score` — all-time best score
- `puzzle-jenga-xp` — total XP
- `puzzle-jenga-streak` / `puzzle-jenga-last-played` — streak tracking (**uses local date, not UTC**)
- `puzzle-jenga-daily` — today's daily challenge record (date, attemptsUsed, bestScore, completed)
- `puzzle-jenga-achievements` — array of unlocked achievement IDs

### `src/hooks/useGameState.ts`
The single source of truth. Exports one hook: `useGameState()`. All game logic lives here — do not add gameplay logic in components. Key actions exported:
- `selectTopic`, `selectGameDifficulty`, `startDailyChallenge`
- `goToStudyTopicSelect`, `startStudy`, `finishStudy`
- `goToMultiplayerSetup`, `startMultiplayer`
- `useExtraLife`, `useFiftyFifty`, `useFreezeTimer`
- `selectBlock`, `showHint`, `submitAnswer`, `finaliseBlockRemoval`, `dismissQuestion`
- `clearToast`, `goBackToTopics`, `goBackToDifficulty`, `restartSame`

### `src/lib/sounds.ts`
Singleton sound engine. Call `playSound('correct')` anywhere client-side. Call `setSoundMuted(true)` to mute. Never create an `AudioContext` outside this file.

### `src/styles/global.css`
All styles in one file, organised by section comments. No CSS modules, no Tailwind. Add new styles at the end of the relevant section.

## Game mechanics

### Phases (GamePhase)
```
topic-select ──→ difficulty-select ──→ playing ──→ won | lost
     │                                              
     ├──→ multiplayer-setup ──→ playing
     │
     ├──→ study-topic-select ──→ study
```

### Topics (7)
`math` · `science` · `social` · `tech` · `geography` · `english` · `history`

### Difficulty levels (GameDifficulty)
| Level | Lives | Blocks to win | Timer | Answer format | Score multiplier |
|---|---|---|---|---|---|
| Easy | 3 | 10 | 30s | Free text | 1× |
| Intermediate | 3 | 14 | 25s | Free text | 1.5× |
| Hard | 2 | 18 | 20s | Multiple choice (4 options) | 2× |
| Professional | 1 | 24 | 15s | Multiple choice (4 options) | 3× |

### Adaptive question difficulty
Within a game, question difficulty (easy/medium/hard) adapts automatically:
- 2 consecutive correct → harder questions
- 2 consecutive wrong → easier questions (unless Professional, which locks at hard)

### Scoring
`points = (SCORE_MAP[questionDifficulty] − hintPenalty) × scoreMultiplier × (1 + streakBonus)`  
Minimum 5 points per block.

### Streak & score bonus
- Streak increments when you play on consecutive **local** calendar days (any game, win or loss).
- 3+ day streak → +10% score · 7+ days → +20% · 14+ days → +30%.
- **Always use local date (not UTC)** when computing streak dates in `persistence.ts`.

### XP system
- +10 XP per correct answer, +50 XP on win, +25 XP daily challenge bonus.
- 5 rank titles: Beginner (0) → Solver (100) → Strategist (300) → Master (700) → Architect (1500).

### Power-ups (unlocked by XP rank, one use per game)
- ❤️ **Extra Life** — unlocks at 100 XP. Adds +1 life mid-game.
- ✂️ **50/50** — unlocks at 300 XP. Eliminates 2 wrong MC options (MC mode only).
- ❄️ **Freeze Timer** — unlocks at 700 XP. Pauses countdown 5 seconds.
- Power-ups show in the question modal and the HUD sidebar.

### Achievements (9 total, stored permanently)
`first_win` · `streak_3` · `streak_7` · `beat_pro` · `score_1000` · `daily` · `no_hints` · `flawless` · `study_first`

### Daily Challenge
- One topic + difficulty per calendar day, seeded deterministically from the date.
- Max 3 attempts per day. Bonus +25 XP on win.
- Resets at local midnight.

### Study Mode
- Flash-card browser for any topic. Modes: All / Easy / Medium / Hard / 🔀 Shuffle / 📅 Daily.
- **Shuffle** — random order, reshuffle button available.
- **Daily** — 15 questions seeded by date, rotates every day.
- Completion screen appears after the last card with a "Play Now" CTA.
- No lives, no timer, no score. Unlocks `study_first` achievement on first session.

### Tower fall animation
On game loss, the tower plays a fall-and-collapse CSS animation (~1.1s) before the Game Over screen appears. On win the result screen is immediate.

### Level progression
After winning: Easy → Intermediate → Hard → Professional. GameResult shows a one-click "Try [next]" button. Winning Professional shows the Champion screen.

### Multiplayer (2-player hot-seat)
Players share one device and take turns. Scores, blocks, and mistakes are tracked per player. Winner is determined by total score at the end.

## Development commands

```bash
pnpm dev       # start dev server at http://localhost:4321
pnpm build     # production build to dist/
pnpm preview   # preview the production build locally
```

## Adding a new topic

1. Add the key to `Topic` in `src/types/index.ts`
2. Add metadata to `TOPIC_META` in `src/data/levels.ts`
3. Add at least 7 questions per difficulty level to `src/data/questions.ts` (include `explanation` fields)
4. Update the `topics` array in `getDailyChallengeSeed()` in `src/lib/persistence.ts`
5. Update hero stats count on `TopicSelector.tsx` if needed

## Conventions

- All interactive components are React (`.tsx`). Astro pages are shells only.
- State lives in `useGameState`. Components receive props and call callbacks.
- Sounds are fire-and-forget: call `playSound()` before or after a state action, never inside `setState`.
- Animations are CSS-only (keyframes in `global.css`). Do not import animation libraries.
- All dates must use **local time** (`getFullYear/getMonth/getDate`), never `toISOString()` which returns UTC and breaks streak tracking for UTC+ users.
- Do not add dependencies without a strong reason. The project intentionally has zero runtime dependencies beyond Astro and React.
