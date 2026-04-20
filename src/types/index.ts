export type Topic = 'math' | 'science' | 'social' | 'tech' | 'geography' | 'english' | 'history';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type GameDifficulty = 'easy' | 'intermediate' | 'hard' | 'professional';
export type GamePhase =
  | 'topic-select'
  | 'difficulty-select'
  | 'multiplayer-setup'
  | 'study-topic-select'
  | 'study'
  | 'playing'
  | 'won'
  | 'lost';

export interface Block {
  id: string;
  row: number;
  position: number;
  removed: boolean;
  animatingOut: boolean;
}

export interface Question {
  id: number;
  topic: Topic;
  difficulty: Difficulty;
  question: string;
  answer: string;
  acceptedAnswers: string[];
  hint: string;
  explanation?: string;
}

export interface Level {
  level: number;
  topic: Topic;
  difficulty: Difficulty;
  questionsRequired: number;
  winCondition: 'remove_n_blocks';
  maxMistakes: number;
}

export interface ScoreEntry {
  topic: Topic;
  score: number;
  blocksRemoved: number;
  date: string;
}

export interface ToastData {
  message: string;
  kind: 'up' | 'down' | 'info';
  id: number;
}

export interface PowerUpState {
  extraLife: boolean;
  fiftyFifty: boolean;
  freezeTimer: boolean;
}

export interface AnsweredQuestion {
  id: number;
  question: string;
  correct: boolean;
  topic: Topic;
}

export interface PlayerStats {
  totalXP: number;
  streak: number;
  lastPlayedDate: string | null;
  achievements: string[];
}

export interface MultiplayerState {
  enabled: boolean;
  playerNames: [string, string];
  currentPlayer: 0 | 1;
  playerScores: [number, number];
  playerBlocks: [number, number];
  playerMistakes: [number, number];
}

export interface GameState {
  phase: GamePhase;
  topic: Topic | null;
  gameDifficulty: GameDifficulty | null;
  blocks: Block[];
  currentQuestion: Question | null;
  questionChoices: string[] | null;
  selectedBlock: Block | null;
  score: number;
  mistakes: number;
  blocksRemoved: number;
  difficulty: Difficulty;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  hintUsed: boolean;
  hintVisible: boolean;
  usedQuestionIds: Set<number>;
  bestScore: number;
  shaking: boolean;
  maxMistakes: number;
  towerRows: number;
  blocksToWin: number;
  hintsAllowed: boolean;
  scoreMultiplier: number;
  toast: ToastData | null;
  playerStats: PlayerStats;
  xpEarned: number;
  isDailyChallenge: boolean;
  multiplayer: MultiplayerState;
  // New features
  blockHistory: AnsweredQuestion[];
  powerUps: PowerUpState;
  eliminatedChoices: string[];
  hintUsedThisGame: boolean;
  newAchievements: string[];
}
