import { useState, useCallback } from 'react';
import type { GameState, Block, Topic, Difficulty, GameDifficulty, PlayerStats, MultiplayerState, PowerUpState, AnsweredQuestion } from '../types';
import { getRandomQuestion, checkAnswer, generateChoices } from '../data/questions';
import {
  BLOCKS_PER_ROW,
  SCORE_MAP,
  DIFFICULTY_RANK,
  GAME_DIFFICULTY_CONFIGS,
  XP_PER_CORRECT,
  XP_PER_WIN,
  XP_DAILY_BONUS,
  POWERUP_UNLOCKS,
  ACHIEVEMENTS,
  type GameDifficultyConfig,
} from '../data/levels';
import {
  loadBestScore,
  saveBestScore,
  loadXP,
  addXP,
  loadStreak,
  recordPlayedToday,
  streakScoreBonus,
  loadDailyRecord,
  recordDailyAttempt,
  getDailyChallengeSeed,
  DAILY_MAX_ATTEMPTS,
  loadAchievements,
  unlockAchievement,
} from '../lib/persistence';

function initTower(rows: number): Block[] {
  const blocks: Block[] = [];
  for (let row = 0; row < rows; row++) {
    for (let pos = 0; pos < BLOCKS_PER_ROW; pos++) {
      blocks.push({ id: `${row}-${pos}`, row, position: pos, removed: false, animatingOut: false });
    }
  }
  return blocks;
}

function loadPlayerStats(): PlayerStats {
  const { streak, lastPlayed } = loadStreak();
  return {
    totalXP: loadXP(),
    streak,
    lastPlayedDate: lastPlayed,
    achievements: loadAchievements(),
  };
}

function initPowerUps(xp: number): PowerUpState {
  return {
    extraLife:   xp >= POWERUP_UNLOCKS.extraLife,
    fiftyFifty:  xp >= POWERUP_UNLOCKS.fiftyFifty,
    freezeTimer: xp >= POWERUP_UNLOCKS.freezeTimer,
  };
}

const defaultMultiplayer = (): MultiplayerState => ({
  enabled: false,
  playerNames: ['Player 1', 'Player 2'],
  currentPlayer: 0,
  playerScores: [0, 0],
  playerBlocks: [0, 0],
  playerMistakes: [0, 0],
});

const initialState = (): GameState => {
  const ps = loadPlayerStats();
  return {
    phase: 'topic-select',
    topic: null,
    gameDifficulty: null,
    blocks: initTower(8),
    currentQuestion: null,
    questionChoices: null,
    selectedBlock: null,
    score: 0,
    mistakes: 0,
    blocksRemoved: 0,
    difficulty: 'easy',
    consecutiveCorrect: 0,
    consecutiveWrong: 0,
    hintUsed: false,
    hintVisible: false,
    usedQuestionIds: new Set(),
    bestScore: loadBestScore(),
    shaking: false,
    maxMistakes: 3,
    towerRows: 8,
    blocksToWin: 5,
    hintsAllowed: true,
    scoreMultiplier: 1,
    toast: null,
    playerStats: ps,
    xpEarned: 0,
    isDailyChallenge: false,
    multiplayer: defaultMultiplayer(),
    blockHistory: [],
    powerUps: initPowerUps(ps.totalXP),
    eliminatedChoices: [],
    hintUsedThisGame: false,
    newAchievements: [],
  };
};

let toastIdSeq = 0;

function adaptDifficulty(
  current: Difficulty,
  consCorrect: number,
  consWrong: number,
  cfg: GameDifficultyConfig
): { difficulty: Difficulty; direction: 'up' | 'down' | 'none' } {
  let next = current;
  const rank = DIFFICULTY_RANK;

  if (consCorrect >= 2 && rank[current] < rank[cfg.maxDifficulty]) {
    if (current === 'easy') next = 'medium';
    else if (current === 'medium') next = 'hard';
  }
  if (consWrong >= 2 && cfg.adaptiveDown && rank[current] > rank[cfg.startingDifficulty]) {
    if (current === 'hard') next = 'medium';
    else if (current === 'medium') next = 'easy';
  }
  if (!cfg.adaptiveDown) next = 'hard';

  const direction = rank[next] > rank[current] ? 'up' : rank[next] < rank[current] ? 'down' : 'none';
  return { difficulty: next, direction };
}

/** Check achievements and return newly unlocked IDs */
function checkAchievements(params: {
  won: boolean;
  score: number;
  gameDifficulty: GameDifficulty;
  streak: number;
  hintUsedThisGame: boolean;
  mistakes: number;
  isDailyChallenge: boolean;
  existingAchievements: string[];
}): string[] {
  const newlyUnlocked: string[] = [];
  const check = (id: string, condition: boolean) => {
    if (condition && !params.existingAchievements.includes(id)) {
      if (unlockAchievement(id)) newlyUnlocked.push(id);
    }
  };

  check('first_win',   params.won);
  check('beat_pro',    params.won && params.gameDifficulty === 'professional');
  check('score_1000',  params.score >= 1000);
  check('streak_3',    params.streak >= 3);
  check('streak_7',    params.streak >= 7);
  check('no_hints',    params.won && !params.hintUsedThisGame);
  check('flawless',    params.won && params.mistakes === 0);
  check('daily',       params.won && params.isDailyChallenge);

  return newlyUnlocked;
}

// Shared game init fields
function gameInitFields(cfg: GameDifficultyConfig, ps: PlayerStats) {
  return {
    phase: 'playing' as const,
    blocks: initTower(cfg.towerRows),
    score: 0,
    mistakes: 0,
    blocksRemoved: 0,
    difficulty: cfg.startingDifficulty as Difficulty,
    consecutiveCorrect: 0,
    consecutiveWrong: 0,
    usedQuestionIds: new Set<number>(),
    currentQuestion: null,
    questionChoices: null,
    selectedBlock: null,
    hintUsed: false,
    hintVisible: false,
    shaking: false,
    toast: null,
    maxMistakes: cfg.lives,
    towerRows: cfg.towerRows,
    blocksToWin: cfg.blocksToWin,
    hintsAllowed: cfg.hintsAllowed,
    scoreMultiplier: cfg.scoreMultiplier,
    xpEarned: 0,
    blockHistory: [] as AnsweredQuestion[],
    powerUps: initPowerUps(ps.totalXP),
    eliminatedChoices: [] as string[],
    hintUsedThisGame: false,
    newAchievements: [] as string[],
  };
}

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState);

  const selectTopic = useCallback((topic: Topic) => {
    setState(prev => ({ ...prev, phase: 'difficulty-select', topic }));
  }, []);

  const selectGameDifficulty = useCallback((gd: GameDifficulty) => {
    const cfg = GAME_DIFFICULTY_CONFIGS[gd];
    setState(prev => ({
      ...prev,
      gameDifficulty: gd,
      isDailyChallenge: false,
      multiplayer: { ...prev.multiplayer, enabled: false },
      ...gameInitFields(cfg, prev.playerStats),
    }));
  }, []);

  const startDailyChallenge = useCallback(() => {
    const { topic, gameDifficulty } = getDailyChallengeSeed();
    const rec = loadDailyRecord();
    if (rec.attemptsUsed >= DAILY_MAX_ATTEMPTS) return;
    const cfg = GAME_DIFFICULTY_CONFIGS[gameDifficulty];
    setState(prev => ({
      ...prev,
      topic,
      gameDifficulty,
      isDailyChallenge: true,
      multiplayer: { ...prev.multiplayer, enabled: false },
      ...gameInitFields(cfg, prev.playerStats),
    }));
  }, []);

  // ─── Study mode ───────────────────────────────────────────────────────────

  const goToStudyTopicSelect = useCallback(() => {
    setState(prev => ({ ...prev, phase: 'study-topic-select' }));
  }, []);

  const startStudy = useCallback((topic: Topic) => {
    setState(prev => ({ ...prev, phase: 'study', topic }));
  }, []);

  const finishStudy = useCallback(() => {
    // Award the study achievement on first study session
    const existing = loadAchievements();
    let newAchievements: string[] = [];
    if (!existing.includes('study_first')) {
      if (unlockAchievement('study_first')) newAchievements = ['study_first'];
    }
    setState(prev => ({
      ...prev,
      phase: 'topic-select',
      playerStats: { ...prev.playerStats, achievements: loadAchievements() },
      newAchievements,
    }));
  }, []);

  // ─── Multiplayer ──────────────────────────────────────────────────────────

  const goToMultiplayerSetup = useCallback(() => {
    setState(prev => ({ ...prev, phase: 'multiplayer-setup' }));
  }, []);

  const startMultiplayer = useCallback((
    playerNames: [string, string],
    topic: Topic,
    gd: GameDifficulty,
  ) => {
    const cfg = GAME_DIFFICULTY_CONFIGS[gd];
    setState(prev => ({
      ...prev,
      topic,
      gameDifficulty: gd,
      isDailyChallenge: false,
      multiplayer: {
        enabled: true,
        playerNames,
        currentPlayer: 0,
        playerScores: [0, 0],
        playerBlocks: [0, 0],
        playerMistakes: [0, 0],
      },
      ...gameInitFields(cfg, prev.playerStats),
    }));
  }, []);

  // ─── Power-ups ────────────────────────────────────────────────────────────

  const useExtraLife = useCallback(() => {
    setState(prev => {
      if (!prev.powerUps.extraLife) return prev;
      return {
        ...prev,
        maxMistakes: prev.maxMistakes + 1,
        powerUps: { ...prev.powerUps, extraLife: false },
        toast: { message: '❤️ Extra life used! +1 life added', kind: 'info', id: ++toastIdSeq },
      };
    });
  }, []);

  const useFiftyFifty = useCallback(() => {
    setState(prev => {
      if (!prev.powerUps.fiftyFifty || !prev.questionChoices || prev.currentQuestion === null) return prev;
      // Pick 2 wrong choices to eliminate (keep correct + 1 wrong)
      const correct = prev.currentQuestion.answer;
      const wrongOnes = prev.questionChoices.filter(c =>
        c.trim().toLowerCase() !== correct.trim().toLowerCase()
      );
      // Shuffle wrong ones and eliminate first 2
      const shuffled = [...wrongOnes].sort(() => Math.random() - 0.5);
      const toEliminate = shuffled.slice(0, 2);
      return {
        ...prev,
        eliminatedChoices: toEliminate,
        powerUps: { ...prev.powerUps, fiftyFifty: false },
      };
    });
  }, []);

  // freezeTimer is handled in QuestionModal with state; we just mark it used here
  const useFreezeTimer = useCallback((onFreeze: (seconds: number) => void) => {
    setState(prev => {
      if (!prev.powerUps.freezeTimer) return prev;
      onFreeze(5);
      return {
        ...prev,
        powerUps: { ...prev.powerUps, freezeTimer: false },
        toast: { message: '⏱️ Timer frozen for 5 seconds!', kind: 'info', id: ++toastIdSeq },
      };
    });
  }, []);

  // ─── Block selection ──────────────────────────────────────────────────────

  const selectBlock = useCallback((block: Block) => {
    setState(prev => {
      if (prev.currentQuestion || block.removed || block.animatingOut) return prev;
      const question = getRandomQuestion(prev.topic!, prev.difficulty, prev.usedQuestionIds);
      if (!question) return prev;
      const cfg = GAME_DIFFICULTY_CONFIGS[prev.gameDifficulty!];
      const choices = cfg.multipleChoice ? generateChoices(question) : null;
      return {
        ...prev,
        selectedBlock: block,
        currentQuestion: question,
        questionChoices: choices,
        hintUsed: false,
        hintVisible: false,
        eliminatedChoices: [],
      };
    });
  }, []);

  const showHint = useCallback(() => {
    setState(prev => ({ ...prev, hintVisible: true, hintUsed: true, hintUsedThisGame: true }));
  }, []);

  // ─── Answer submission ────────────────────────────────────────────────────

  const submitAnswer = useCallback((userAnswer: string) => {
    setState(prev => {
      if (!prev.currentQuestion || !prev.selectedBlock) return prev;
      const cfg = GAME_DIFFICULTY_CONFIGS[prev.gameDifficulty!];
      const correct = checkAnswer(userAnswer, prev.currentQuestion);
      const usedIds = new Set(prev.usedQuestionIds);
      usedIds.add(prev.currentQuestion.id);

      // Update block history (keep last 5)
      const historyEntry: AnsweredQuestion = {
        id: prev.currentQuestion.id,
        question: prev.currentQuestion.question,
        correct,
        topic: prev.currentQuestion.topic,
      };
      const blockHistory = [historyEntry, ...prev.blockHistory].slice(0, 5);

      if (correct) {
        const hintPenalty = prev.hintUsed ? cfg.hintPenalty : 0;
        const basePoints = SCORE_MAP[prev.difficulty];
        const streakBonus = streakScoreBonus(prev.playerStats.streak);
        const points = Math.max(
          Math.round((basePoints - hintPenalty) * prev.scoreMultiplier * (1 + streakBonus)),
          5
        );
        const newScore = prev.score + points;
        const newConsecCorrect = prev.consecutiveCorrect + 1;
        const { difficulty: newDiff, direction } = adaptDifficulty(prev.difficulty, newConsecCorrect, 0, cfg);
        const newBlocksRemoved = prev.blocksRemoved + 1;
        const won = newBlocksRemoved >= prev.blocksToWin;
        const xpGain = XP_PER_CORRECT;
        const newXPEarned = prev.xpEarned + xpGain;

        saveBestScore(newScore);

        let newPlayerStats = prev.playerStats;
        let newAchievements: string[] = [];

        if (won && !prev.multiplayer.enabled) {
          const totalXPGain = newXPEarned + XP_PER_WIN + (prev.isDailyChallenge ? XP_DAILY_BONUS : 0);
          const newTotalXP = addXP(totalXPGain);
          const updatedStreak = recordPlayedToday();
          if (prev.isDailyChallenge) recordDailyAttempt(newScore, true);

          newAchievements = checkAchievements({
            won: true,
            score: newScore,
            gameDifficulty: prev.gameDifficulty!,
            streak: updatedStreak.streak,
            hintUsedThisGame: prev.hintUsedThisGame,
            mistakes: prev.mistakes,
            isDailyChallenge: prev.isDailyChallenge,
            existingAchievements: prev.playerStats.achievements,
          });

          newPlayerStats = {
            totalXP: newTotalXP,
            streak: updatedStreak.streak,
            lastPlayedDate: updatedStreak.lastPlayed,
            achievements: loadAchievements(),
          };
        }

        // Multiplayer: update current player's score + blocks, then switch turn
        let newMultiplayer = prev.multiplayer;
        if (prev.multiplayer.enabled) {
          const p = prev.multiplayer.currentPlayer;
          const newScores = [...prev.multiplayer.playerScores] as [number, number];
          const newBlocks = [...prev.multiplayer.playerBlocks] as [number, number];
          newScores[p] += points;
          newBlocks[p] += 1;
          const nextPlayer = won ? p : ((p === 0 ? 1 : 0) as 0 | 1);
          newMultiplayer = { ...prev.multiplayer, playerScores: newScores, playerBlocks: newBlocks, currentPlayer: nextPlayer };
        }

        const toast = direction !== 'none'
          ? { message: direction === 'up' ? 'Level Up! 🔥 Questions are harder now' : 'Dropping difficulty 💡', kind: direction as 'up' | 'down', id: ++toastIdSeq }
          : prev.multiplayer.enabled && !won
            ? { message: `${newMultiplayer.playerNames[newMultiplayer.currentPlayer]}'s turn! 🎮`, kind: 'info' as const, id: ++toastIdSeq }
            : null;

        return {
          ...prev,
          blocks: prev.blocks.map(b => b.id === prev.selectedBlock!.id ? { ...b, animatingOut: true } : b),
          score: newScore,
          blocksRemoved: newBlocksRemoved,
          consecutiveCorrect: newConsecCorrect,
          consecutiveWrong: 0,
          difficulty: newDiff,
          currentQuestion: null,
          questionChoices: null,
          selectedBlock: null,
          usedQuestionIds: usedIds,
          hintUsed: false,
          hintVisible: false,
          eliminatedChoices: [],
          phase: won ? 'won' : prev.phase,
          bestScore: Math.max(prev.bestScore, newScore),
          xpEarned: newXPEarned,
          playerStats: newPlayerStats,
          multiplayer: newMultiplayer,
          blockHistory,
          newAchievements,
          toast: toast ?? prev.toast,
        };
      } else {
        const newMistakes = prev.mistakes + 1;
        const newConsecWrong = prev.consecutiveWrong + 1;
        const { difficulty: newDiff, direction } = adaptDifficulty(prev.difficulty, 0, newConsecWrong, cfg);
        const lost = newMistakes >= prev.maxMistakes;

        let newPlayerStats = prev.playerStats;
        let newAchievements: string[] = [];

        if (lost && !prev.multiplayer.enabled) {
          const newTotalXP = addXP(prev.xpEarned);
          const updatedStreak = recordPlayedToday();
          if (prev.isDailyChallenge) recordDailyAttempt(prev.score, false);

          newAchievements = checkAchievements({
            won: false,
            score: prev.score,
            gameDifficulty: prev.gameDifficulty!,
            streak: updatedStreak.streak,
            hintUsedThisGame: prev.hintUsedThisGame,
            mistakes: newMistakes,
            isDailyChallenge: prev.isDailyChallenge,
            existingAchievements: prev.playerStats.achievements,
          });

          newPlayerStats = {
            totalXP: newTotalXP,
            streak: updatedStreak.streak,
            lastPlayedDate: updatedStreak.lastPlayed,
            achievements: loadAchievements(),
          };
        }

        // Multiplayer: track mistakes per player, switch turn on wrong
        let newMultiplayer = prev.multiplayer;
        if (prev.multiplayer.enabled) {
          const p = prev.multiplayer.currentPlayer;
          const newMistakesArr = [...prev.multiplayer.playerMistakes] as [number, number];
          newMistakesArr[p] += 1;
          const nextPlayer = lost ? p : ((p === 0 ? 1 : 0) as 0 | 1);
          newMultiplayer = { ...prev.multiplayer, playerMistakes: newMistakesArr, currentPlayer: nextPlayer };
        }

        const toast = direction !== 'none'
          ? { message: 'Dropping difficulty 💡 Take a breath', kind: 'down' as const, id: ++toastIdSeq }
          : prev.multiplayer.enabled && !lost
            ? { message: `${newMultiplayer.playerNames[newMultiplayer.currentPlayer]}'s turn! 🎮`, kind: 'info' as const, id: ++toastIdSeq }
            : null;

        return {
          ...prev,
          mistakes: newMistakes,
          consecutiveCorrect: 0,
          consecutiveWrong: newConsecWrong,
          difficulty: newDiff,
          currentQuestion: null,
          questionChoices: null,
          selectedBlock: null,
          usedQuestionIds: usedIds,
          hintUsed: false,
          hintVisible: false,
          eliminatedChoices: [],
          phase: lost ? 'lost' : prev.phase,
          shaking: true,
          playerStats: newPlayerStats,
          multiplayer: newMultiplayer,
          blockHistory,
          newAchievements,
          toast: toast ?? prev.toast,
        };
      }
    });

    setTimeout(() => setState(prev => ({ ...prev, shaking: false })), 650);
  }, []);

  const finaliseBlockRemoval = useCallback((blockId: string) => {
    setState(prev => ({
      ...prev,
      blocks: prev.blocks.map(b => b.id === blockId ? { ...b, removed: true, animatingOut: false } : b),
    }));
  }, []);

  const dismissQuestion = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentQuestion: null,
      questionChoices: null,
      selectedBlock: null,
      hintUsed: false,
      hintVisible: false,
      eliminatedChoices: [],
    }));
  }, []);

  const clearToast = useCallback(() => {
    setState(prev => ({ ...prev, toast: null }));
  }, []);

  const goBackToTopics = useCallback(() => {
    setState(initialState());
  }, []);

  const goBackToDifficulty = useCallback(() => {
    setState(prev => ({ ...prev, phase: 'difficulty-select' }));
  }, []);

  const restartSame = useCallback(() => {
    setState(prev => {
      if (!prev.gameDifficulty) return initialState();
      const cfg = GAME_DIFFICULTY_CONFIGS[prev.gameDifficulty];
      const ps = loadPlayerStats();
      const mpReset: typeof prev.multiplayer = prev.multiplayer.enabled
        ? { ...prev.multiplayer, currentPlayer: 0, playerScores: [0, 0], playerBlocks: [0, 0], playerMistakes: [0, 0] }
        : prev.multiplayer;
      return {
        ...prev,
        multiplayer: mpReset,
        playerStats: ps,
        ...gameInitFields(cfg, ps),
      };
    });
  }, []);

  return {
    state,
    selectTopic,
    selectGameDifficulty,
    startDailyChallenge,
    goToStudyTopicSelect,
    startStudy,
    finishStudy,
    goToMultiplayerSetup,
    startMultiplayer,
    useExtraLife,
    useFiftyFifty,
    useFreezeTimer,
    selectBlock,
    showHint,
    submitAnswer,
    finaliseBlockRemoval,
    dismissQuestion,
    clearToast,
    goBackToTopics,
    goBackToDifficulty,
    restartSame,
  };
}
