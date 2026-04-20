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
  towerRows: number;          // actual height of the tower for this level
  blocksToWin: number;
  hintsAllowed: boolean;
  hintPenalty: number;
  scoreMultiplier: number;
  color: string;
  adaptiveDown: boolean;
  multipleChoice: boolean;   // Hard & Professional present 4-option choices
  questionTimeLimit: number; // seconds per question (0 = no limit)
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
    towerRows: 8,      // 24 blocks total
    blocksToWin: 10,
    hintsAllowed: true,
    hintPenalty: 5,
    scoreMultiplier: 1,
    color: '#45e3a8',
    adaptiveDown: true,
    multipleChoice: false,
    questionTimeLimit: 30,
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
    towerRows: 11,     // 33 blocks total
    blocksToWin: 14,
    hintsAllowed: true,
    hintPenalty: 5,
    scoreMultiplier: 1.5,
    color: '#f1be32',
    adaptiveDown: true,
    multipleChoice: false,
    questionTimeLimit: 25,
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
    towerRows: 14,     // 42 blocks total
    blocksToWin: 18,
    hintsAllowed: true,
    hintPenalty: 10,
    scoreMultiplier: 2,
    color: '#ff9933',
    adaptiveDown: true,
    multipleChoice: true,
    questionTimeLimit: 20,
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
    towerRows: 18,     // 54 blocks total — full tower
    blocksToWin: 24,
    hintsAllowed: false,
    hintPenalty: 0,
    scoreMultiplier: 3,
    color: '#ff4040',
    adaptiveDown: false,
    multipleChoice: true,
    questionTimeLimit: 15,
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
  geography: {
    label: 'Geography',
    icon: '🗺️',
    description: 'Capitals, countries, rivers & landmarks',
    color: '#5ecbfa',
  },
  english: {
    label: 'English',
    icon: '📖',
    description: 'Grammar, vocabulary, literature & writing',
    color: '#ff9966',
  },
  history: {
    label: 'History',
    icon: '📜',
    description: 'Ancient civilisations, wars, leaders & key events',
    color: '#cd7c2f',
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

// ─── XP System ────────────────────────────────────────────────────────────────
export const XP_PER_CORRECT = 10;
export const XP_PER_WIN     = 50;
export const XP_DAILY_BONUS = 25;   // extra XP for completing the daily challenge

export interface XPTitle {
  title: string;
  minXP: number;
  icon: string;
  color: string;
}

export const XP_TITLES: XPTitle[] = [
  { title: 'Beginner',   minXP: 0,    icon: '🌱', color: '#858591' },
  { title: 'Solver',     minXP: 100,  icon: '🔍', color: '#45e3a8' },
  { title: 'Strategist', minXP: 300,  icon: '⚔️',  color: '#f1be32' },
  { title: 'Master',     minXP: 700,  icon: '🏆', color: '#ff9933' },
  { title: 'Architect',  minXP: 1500, icon: '🏛️', color: '#da8bff' },
];

export function getXPTitle(xp: number): XPTitle {
  for (let i = XP_TITLES.length - 1; i >= 0; i--) {
    if (xp >= XP_TITLES[i].minXP) return XP_TITLES[i];
  }
  return XP_TITLES[0];
}

export function getNextXPTitle(xp: number): XPTitle | null {
  for (const t of XP_TITLES) {
    if (xp < t.minXP) return t;
  }
  return null; // already at max title
}

// ─── Achievements ─────────────────────────────────────────────────────────────
export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_win',    title: 'First Victory',   description: 'Win your first game',                icon: '🏆' },
  { id: 'streak_3',     title: 'On a Roll',        description: 'Reach a 3-day streak',               icon: '🎯' },
  { id: 'streak_7',     title: 'Week Warrior',     description: 'Reach a 7-day streak',               icon: '🔥' },
  { id: 'beat_pro',     title: 'Pro Slayer',       description: 'Win on Professional difficulty',     icon: '💀' },
  { id: 'score_1000',   title: 'High Scorer',      description: 'Score 1000+ in a single game',       icon: '⭐' },
  { id: 'daily',        title: 'Daily Devotion',   description: 'Complete a daily challenge',         icon: '📅' },
  { id: 'no_hints',     title: 'Purist',           description: 'Win without using any hints',        icon: '🧠' },
  { id: 'flawless',     title: 'Flawless',         description: 'Win without making any mistakes',    icon: '✨' },
  { id: 'study_first',  title: 'Scholar',          description: 'Complete your first study session',  icon: '📚' },
];

// ─── Power-up XP unlock thresholds ───────────────────────────────────────────
// Matches the XP_TITLES milestones: Solver=100, Strategist=300, Master=700
export const POWERUP_UNLOCKS: Record<keyof import('../types').PowerUpState, number> = {
  extraLife:   100,
  fiftyFifty:  300,
  freezeTimer: 700,
};

/** Progress (0–1) toward the next title level. */
export function xpProgress(xp: number): number {
  const current = getXPTitle(xp);
  const next    = getNextXPTitle(xp);
  if (!next) return 1;
  const range = next.minXP - current.minXP;
  const done  = xp - current.minXP;
  return Math.min(done / range, 1);
}
