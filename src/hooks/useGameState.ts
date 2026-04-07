import { useState, useCallback } from 'react';
import type { GameState, Block, Topic, Difficulty, GameDifficulty } from '../types';
import { getRandomQuestion, checkAnswer, generateChoices } from '../data/questions';
import {
  TOWER_ROWS,
  BLOCKS_PER_ROW,
  SCORE_MAP,
  DIFFICULTY_RANK,
  GAME_DIFFICULTY_CONFIGS,
  type GameDifficultyConfig,
} from '../data/levels';

const SCORE_KEY = 'puzzle-jenga-best-score';

function initTower(): Block[] {
  const blocks: Block[] = [];
  for (let row = 0; row < TOWER_ROWS; row++) {
    for (let pos = 0; pos < BLOCKS_PER_ROW; pos++) {
      blocks.push({ id: `${row}-${pos}`, row, position: pos, removed: false, animatingOut: false });
    }
  }
  return blocks;
}

function loadBestScore(): number {
  try { return parseInt(localStorage.getItem(SCORE_KEY) ?? '0', 10) || 0; }
  catch { return 0; }
}

function saveBestScore(score: number): void {
  try {
    if (score > loadBestScore()) localStorage.setItem(SCORE_KEY, String(score));
  } catch { /* unavailable */ }
}

const initialState = (): GameState => ({
  phase: 'topic-select',
  topic: null,
  gameDifficulty: null,
  blocks: initTower(),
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
  blocksToWin: 5,
  hintsAllowed: true,
  scoreMultiplier: 1,
  toast: null,
});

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
  // Lock professional at hard always
  if (!cfg.adaptiveDown) next = 'hard';

  const direction = rank[next] > rank[current] ? 'up' : rank[next] < rank[current] ? 'down' : 'none';
  return { difficulty: next, direction };
}

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState);

  const selectTopic = useCallback((topic: Topic) => {
    setState(prev => ({
      ...prev,
      phase: 'difficulty-select',
      topic,
    }));
  }, []);

  const selectGameDifficulty = useCallback((gd: GameDifficulty) => {
    const cfg = GAME_DIFFICULTY_CONFIGS[gd];
    setState(prev => ({
      ...prev,
      phase: 'playing',
      gameDifficulty: gd,
      blocks: initTower(),
      score: 0,
      mistakes: 0,
      blocksRemoved: 0,
      difficulty: cfg.startingDifficulty,
      consecutiveCorrect: 0,
      consecutiveWrong: 0,
      usedQuestionIds: new Set(),
      currentQuestion: null,
      questionChoices: null,
      selectedBlock: null,
      hintUsed: false,
      hintVisible: false,
      shaking: false,
      toast: null,
      maxMistakes: cfg.lives,
      blocksToWin: cfg.blocksToWin,
      hintsAllowed: cfg.hintsAllowed,
      scoreMultiplier: cfg.scoreMultiplier,
    }));
  }, []);

  const selectBlock = useCallback((block: Block) => {
    setState(prev => {
      if (prev.currentQuestion || block.removed || block.animatingOut) return prev;
      const question = getRandomQuestion(prev.topic!, prev.difficulty, prev.usedQuestionIds);
      if (!question) return prev;
      const cfg = GAME_DIFFICULTY_CONFIGS[prev.gameDifficulty!];
      const choices = cfg.multipleChoice ? generateChoices(question) : null;
      return { ...prev, selectedBlock: block, currentQuestion: question, questionChoices: choices, hintUsed: false, hintVisible: false };
    });
  }, []);

  const showHint = useCallback(() => {
    setState(prev => ({ ...prev, hintVisible: true, hintUsed: true }));
  }, []);

  const submitAnswer = useCallback((userAnswer: string) => {
    setState(prev => {
      if (!prev.currentQuestion || !prev.selectedBlock) return prev;
      const cfg = GAME_DIFFICULTY_CONFIGS[prev.gameDifficulty!];
      const correct = checkAnswer(userAnswer, prev.currentQuestion);
      const usedIds = new Set(prev.usedQuestionIds);
      usedIds.add(prev.currentQuestion.id);

      if (correct) {
        const hintPenalty = prev.hintUsed ? cfg.hintPenalty : 0;
        const basePoints = SCORE_MAP[prev.difficulty];
        const points = Math.max((basePoints - hintPenalty) * prev.scoreMultiplier, 5);
        const newScore = prev.score + Math.round(points);
        const newConsecCorrect = prev.consecutiveCorrect + 1;
        const { difficulty: newDiff, direction } = adaptDifficulty(prev.difficulty, newConsecCorrect, 0, cfg);
        const newBlocksRemoved = prev.blocksRemoved + 1;
        const won = newBlocksRemoved >= prev.blocksToWin;

        saveBestScore(newScore);

        const toast = direction !== 'none'
          ? { message: direction === 'up' ? 'Level Up! 🔥 Questions are harder now' : 'Dropping difficulty 💡', kind: direction as 'up' | 'down', id: ++toastIdSeq }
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
          phase: won ? 'won' : prev.phase,
          bestScore: Math.max(prev.bestScore, newScore),
          toast: toast ?? prev.toast,
        };
      } else {
        const newMistakes = prev.mistakes + 1;
        const newConsecWrong = prev.consecutiveWrong + 1;
        const { difficulty: newDiff, direction } = adaptDifficulty(prev.difficulty, 0, newConsecWrong, cfg);
        const lost = newMistakes >= prev.maxMistakes;

        const toast = direction !== 'none'
          ? { message: 'Dropping difficulty 💡 Take a breath', kind: 'down' as const, id: ++toastIdSeq }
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
          phase: lost ? 'lost' : prev.phase,
          shaking: true,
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
    setState(prev => ({ ...prev, currentQuestion: null, questionChoices: null, selectedBlock: null, hintUsed: false, hintVisible: false }));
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
      return {
        ...prev,
        phase: 'playing',
        blocks: initTower(),
        score: 0,
        mistakes: 0,
        blocksRemoved: 0,
        difficulty: cfg.startingDifficulty,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        usedQuestionIds: new Set(),
        currentQuestion: null,
        questionChoices: null,
        selectedBlock: null,
        hintUsed: false,
        hintVisible: false,
        shaking: false,
        toast: null,
      };
    });
  }, []);

  return {
    state,
    selectTopic,
    selectGameDifficulty,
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
