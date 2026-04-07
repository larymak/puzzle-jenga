import type { Topic, GameDifficulty, Difficulty } from '../types';

export interface GameDifficultyConfig {
  key: GameDifficulty;
  label: string;
  icon: string;
  tagline: string;
  description: string;
  startingDifficulty: Difficulty;
  maxDifficulty: Difficulty;
  lives: number;
  blocksToWin: number;
  hintsAllowed: boolean;
  hintPenalty: number;
  scoreMultiplier: number;
  color: string;
  adaptiveDown: boolean;
  multipleChoice: boolean;   // Hard & Professional present 4-option choices
}

export const GAME_DIFFICULTY_CONFIGS: Record<GameDifficulty, GameDifficultyConfig> = {
  easy: {
    key: 'easy',
    label: 'Easy',
    icon: '🌱',
    tagline: 'Just starting out',
    description: 'Beginner questions, 3 lives, hints available.',
    startingDifficulty: 'easy',
    maxDifficulty: 'medium',
    lives: 3,
    blocksToWin: 10,
    hintsAllowed: true,
    hintPenalty: 5,
    scoreMultiplier: 1,
    color: '#45e3a8',
    adaptiveDown: true,
    multipleChoice: false,
  },
  intermediate: {
    key: 'intermediate',
    label: 'Intermediate',
    icon: '⚡',
    tagline: 'Getting serious',
    description: 'Mixed difficulty that adapts to your pace.',
    startingDifficulty: 'medium',
    maxDifficulty: 'hard',
    lives: 3,
    blocksToWin: 14,
    hintsAllowed: true,
    hintPenalty: 5,
    scoreMultiplier: 1.5,
    color: '#f1be32',
    adaptiveDown: true,
    multipleChoice: false,
  },
  hard: {
    key: 'hard',
    label: 'Hard',
    icon: '🔥',
    tagline: 'Expert level',
    description: 'Tough questions, 4-option choices, 2 lives.',
    startingDifficulty: 'hard',
    maxDifficulty: 'hard',
    lives: 2,
    blocksToWin: 18,
    hintsAllowed: true,
    hintPenalty: 10,
    scoreMultiplier: 2,
    color: '#ff9933',
    adaptiveDown: true,
    multipleChoice: true,
  },
  professional: {
    key: 'professional',
    label: 'Professional',
    icon: '💀',
    tagline: 'No mercy',
    description: 'Hard questions, 4-option choices, 1 life, no hints.',
    startingDifficulty: 'hard',
    maxDifficulty: 'hard',
    lives: 1,
    blocksToWin: 24,
    hintsAllowed: false,
    hintPenalty: 0,
    scoreMultiplier: 3,
    color: '#ff4040',
    adaptiveDown: false,
    multipleChoice: true,
  },
};

// Linear progression through difficulty levels
export const DIFFICULTY_PROGRESSION: Record<GameDifficulty, GameDifficulty | null> = {
  easy: 'intermediate',
  intermediate: 'hard',
  hard: 'professional',
  professional: null,
};

export const PROGRESSION_MESSAGES: Record<GameDifficulty, string> = {
  easy: 'You nailed Easy! Ready for a bigger challenge?',
  intermediate: 'Intermediate cleared! The heat is turning up 🔥',
  hard: 'Hard mode defeated! One final boss remains…',
  professional: 'You conquered every level. Puzzle Jenga Champion!',
};

export const TOPIC_META: Record<Topic, { label: string; icon: string; description: string; color: string }> = {
  math: {
    label: 'Mathematics',
    icon: '➗',
    description: 'Numbers, algebra, geometry & more',
    color: '#f1be32',
  },
  science: {
    label: 'Science',
    icon: '🔬',
    description: 'Physics, chemistry, biology & space',
    color: '#45e3a8',
  },
  social: {
    label: 'Social Studies',
    icon: '🌍',
    description: 'History, geography & world affairs',
    color: '#99c9ff',
  },
  tech: {
    label: 'Technology',
    icon: '💻',
    description: 'Computers, coding & the digital world',
    color: '#da8bff',
  },
};

export const TOWER_ROWS = 18;
export const BLOCKS_PER_ROW = 3;

export const SCORE_MAP: Record<Difficulty, number> = {
  easy: 10,
  medium: 20,
  hard: 35,
};

export const DIFFICULTY_RANK: Record<Difficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};
