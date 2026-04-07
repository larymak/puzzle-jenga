export type Topic = 'math' | 'science' | 'social' | 'tech';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type GameDifficulty = 'easy' | 'intermediate' | 'hard' | 'professional';
export type GamePhase = 'topic-select' | 'difficulty-select' | 'playing' | 'won' | 'lost';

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

export interface GameState {
  phase: GamePhase;
  topic: Topic | null;
  gameDifficulty: GameDifficulty | null;
  blocks: Block[];
  currentQuestion: Question | null;
  questionChoices: string[] | null;     // null = free-text mode
  selectedBlock: Block | null;
  score: number;
  mistakes: number;
  blocksRemoved: number;
  difficulty: Difficulty;               // adaptive question difficulty
  consecutiveCorrect: number;
  consecutiveWrong: number;
  hintUsed: boolean;
  hintVisible: boolean;
  usedQuestionIds: Set<number>;
  bestScore: number;
  shaking: boolean;
  // from game difficulty config
  maxMistakes: number;
  blocksToWin: number;
  hintsAllowed: boolean;
  scoreMultiplier: number;
  toast: ToastData | null;
}
