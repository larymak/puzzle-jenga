import type { Topic, GameDifficulty } from '../types';

// ─── Storage keys ─────────────────────────────────────────────────────────────
const BEST_SCORE_KEY  = 'puzzle-jenga-best-score';
const XP_KEY          = 'puzzle-jenga-xp';
const STREAK_KEY      = 'puzzle-jenga-streak';
const LAST_PLAYED_KEY = 'puzzle-jenga-last-played';
const DAILY_KEY       = 'puzzle-jenga-daily';

export const DAILY_MAX_ATTEMPTS = 3;

// ─── Safe localStorage wrappers ───────────────────────────────────────────────
function safeGet(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

function safeSet(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* unavailable */ }
}

/** Returns local date as YYYY-MM-DD. Using local time (not UTC) so that
 *  players in any timezone get the correct calendar day — UTC would cause
 *  streak resets for users who play after ~10 PM in UTC+ timezones. */
function todayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// ─── Best score ───────────────────────────────────────────────────────────────
export function loadBestScore(): number {
  return parseInt(safeGet(BEST_SCORE_KEY) ?? '0', 10) || 0;
}

export function saveBestScore(score: number): void {
  if (score > loadBestScore()) safeSet(BEST_SCORE_KEY, String(score));
}

// ─── XP ───────────────────────────────────────────────────────────────────────
export function loadXP(): number {
  return parseInt(safeGet(XP_KEY) ?? '0', 10) || 0;
}

export function addXP(delta: number): number {
  const next = loadXP() + Math.max(0, delta);
  safeSet(XP_KEY, String(next));
  return next;
}

// ─── Streak ───────────────────────────────────────────────────────────────────
export interface StreakData {
  streak: number;
  lastPlayed: string | null;
}

export function loadStreak(): StreakData {
  return {
    streak: parseInt(safeGet(STREAK_KEY) ?? '0', 10) || 0,
    lastPlayed: safeGet(LAST_PLAYED_KEY),
  };
}

/**
 * Call when a game session ends (won or lost).
 * - If already played today: no change.
 * - If played yesterday: streak + 1.
 * - Otherwise: streak resets to 1.
 */
export function recordPlayedToday(): StreakData {
  const t = todayStr();
  const { streak, lastPlayed } = loadStreak();

  if (lastPlayed === t) {
    return { streak, lastPlayed: t };
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yy = yesterday.getFullYear();
  const ym = String(yesterday.getMonth() + 1).padStart(2, '0');
  const yd = String(yesterday.getDate()).padStart(2, '0');
  const yStr = `${yy}-${ym}-${yd}`;

  const newStreak = lastPlayed === yStr ? streak + 1 : 1;
  safeSet(STREAK_KEY, String(newStreak));
  safeSet(LAST_PLAYED_KEY, t);
  return { streak: newStreak, lastPlayed: t };
}

/** Bonus score multiplier from streak (applied on top of scoreMultiplier). */
export function streakScoreBonus(streak: number): number {
  if (streak >= 14) return 0.3;
  if (streak >= 7)  return 0.2;
  if (streak >= 3)  return 0.1;
  return 0;
}

// ─── Daily challenge ──────────────────────────────────────────────────────────
export interface DailyRecord {
  date: string;          // YYYY-MM-DD
  attemptsUsed: number;
  bestScore: number;
  completed: boolean;    // won at least once
}

export function loadDailyRecord(): DailyRecord {
  const raw = safeGet(DAILY_KEY);
  const t = todayStr();
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as DailyRecord;
      if (parsed.date === t) return parsed;
    } catch { /* corrupt */ }
  }
  return { date: t, attemptsUsed: 0, bestScore: 0, completed: false };
}

export function recordDailyAttempt(score: number, won: boolean): DailyRecord {
  const rec = loadDailyRecord();
  const updated: DailyRecord = {
    ...rec,
    attemptsUsed: rec.attemptsUsed + 1,
    bestScore: Math.max(rec.bestScore, score),
    completed: rec.completed || won,
  };
  safeSet(DAILY_KEY, JSON.stringify(updated));
  return updated;
}

// ─── Daily challenge seed (date → deterministic topic + difficulty) ───────────
export function getDailyChallengeSeed(dateStr?: string): { topic: Topic; gameDifficulty: GameDifficulty } {
  const d = dateStr ?? todayStr();
  // Two independent hashes from the same date string so topic and difficulty
  // rotate independently (one won't predict the other).
  let h1 = 0x9e3779b9;
  let h2 = 0x6c62272e;
  for (let i = 0; i < d.length; i++) {
    h1 = Math.imul(h1 ^ d.charCodeAt(i), 0x9e3779b9);
    h2 = Math.imul(h2 ^ d.charCodeAt(i), 0x6c62272e);
  }
  h1 = Math.abs(h1 >>> 0);
  h2 = Math.abs(h2 >>> 0);

  const topics: Topic[] = ['math', 'science', 'social', 'tech', 'geography', 'english', 'history'];
  // All four difficulties included — variety keeps it interesting.
  // Professional is intentionally rare (1-in-8) to avoid punishing daily habit.
  const difficulties: GameDifficulty[] = [
    'easy', 'easy', 'intermediate', 'intermediate',
    'hard', 'hard', 'intermediate', 'professional',
  ];
  return {
    topic: topics[h1 % topics.length],
    gameDifficulty: difficulties[h2 % difficulties.length],
  };
}

// ─── Achievements ─────────────────────────────────────────────────────────────
const ACHIEVEMENTS_KEY = 'puzzle-jenga-achievements';

export function loadAchievements(): string[] {
  try {
    const raw = safeGet(ACHIEVEMENTS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch { return []; }
}

/** Returns true if newly unlocked (false if already had it). */
export function unlockAchievement(id: string): boolean {
  const existing = loadAchievements();
  if (existing.includes(id)) return false;
  safeSet(ACHIEVEMENTS_KEY, JSON.stringify([...existing, id]));
  return true;
}

/** Seconds until midnight local time (for countdown display). */
export function secondsUntilMidnight(): number {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.floor((midnight.getTime() - now.getTime()) / 1000);
}
