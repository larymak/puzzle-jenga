import { useState, useEffect, useRef } from 'react';
import { useGameState } from '../hooks/useGameState';
import { playSound, setSoundMuted } from '../lib/sounds';
import { checkAnswer } from '../data/questions';
import { DIFFICULTY_RANK } from '../data/levels';
import TopicSelector from './TopicSelector';
import DifficultySelector from './DifficultySelector';
import JengaTower from './JengaTower';
import HUD from './HUD';
import QuestionModal from './QuestionModal';
import GameResult from './GameResult';
import Toast from './Toast';

export default function Game() {
  const {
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
  } = useGameState();

  const [muted, setMuted] = useState(false);

  const {
    phase, topic, gameDifficulty, blocks, currentQuestion, questionChoices,
    selectedBlock, score, bestScore, mistakes, maxMistakes, blocksRemoved, blocksToWin,
    difficulty, hintVisible, hintsAllowed, shaking, toast,
  } = state;

  // ─── Sound effects via refs to track previous values ─────────────────────
  const prevPhaseRef = useRef(phase);
  const prevDiffRef  = useRef(difficulty);

  useEffect(() => {
    if (prevPhaseRef.current !== phase) {
      if (phase === 'won')  playSound('win');
      if (phase === 'lost') playSound('lose');
      prevPhaseRef.current = phase;
    }
  }, [phase]);

  useEffect(() => {
    const prev = prevDiffRef.current;
    if (prev !== difficulty && phase === 'playing') {
      const dir = DIFFICULTY_RANK[difficulty] > DIFFICULTY_RANK[prev] ? 'difficultyUp' : 'difficultyDown';
      playSound(dir);
    }
    prevDiffRef.current = difficulty;
  }, [difficulty]);

  // ─── Mute toggle ─────────────────────────────────────────────────────────
  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  // ─── Answer submission with sound ────────────────────────────────────────
  const handleSubmitAnswer = (answer: string) => {
    if (!currentQuestion) return;
    const correct = checkAnswer(answer, currentQuestion);
    if (correct) {
      playSound('correct');
      setTimeout(() => playSound('blockRemove'), 280);
    } else {
      playSound('wrong');
    }
    submitAnswer(answer);
  };

  // ─── Block click with sound ───────────────────────────────────────────────
  const handleBlockClick = (block: import('../types').Block) => {
    playSound('blockSelect');
    selectBlock(block);
  };

  // ─── Screens ──────────────────────────────────────────────────────────────
  if (phase === 'topic-select') {
    return <TopicSelector onSelect={selectTopic} bestScore={bestScore} />;
  }

  if (phase === 'difficulty-select') {
    return (
      <DifficultySelector
        topic={topic!}
        onSelect={selectGameDifficulty}
        onBack={goBackToTopics}
      />
    );
  }

  return (
    <div className="game-layout">
      <header className="play-header">
        <h1 className="game-title-sm">
          <span className="title-accent">Puzzle</span> Jenga
        </h1>
        <div className="play-header-actions">
          <button className="btn-ghost" onClick={goBackToDifficulty}>
            ← Difficulty
          </button>
          <button className="btn-ghost" onClick={goBackToTopics}>
            ← Topics
          </button>
        </div>
      </header>

      <div className="play-area">
        <HUD
          topic={topic!}
          score={score}
          bestScore={bestScore}
          mistakes={mistakes}
          maxMistakes={maxMistakes}
          blocksRemoved={blocksRemoved}
          blocksToWin={blocksToWin}
          difficulty={difficulty}
          muted={muted}
          onToggleMute={toggleMute}
        />

        <main className="tower-area">
          <JengaTower
            blocks={blocks}
            selectedBlockId={selectedBlock?.id ?? null}
            onBlockClick={handleBlockClick}
            onAnimationEnd={finaliseBlockRemoval}
            shaking={shaking}
          />
        </main>
      </div>

      {currentQuestion && (
        <QuestionModal
          question={currentQuestion}
          difficulty={difficulty}
          hintVisible={hintVisible}
          hintsAllowed={hintsAllowed}
          choices={questionChoices}
          onShowHint={showHint}
          onSubmit={handleSubmitAnswer}
          onDismiss={dismissQuestion}
        />
      )}

      {(phase === 'won' || phase === 'lost') && (
        <GameResult
          won={phase === 'won'}
          topic={topic!}
          gameDifficulty={gameDifficulty!}
          score={score}
          bestScore={bestScore}
          blocksRemoved={blocksRemoved}
          onRestart={restartSame}
          onNextLevel={selectGameDifficulty}
          onChangeTopic={goBackToTopics}
        />
      )}

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          kind={toast.kind}
          onDone={clearToast}
        />
      )}
    </div>
  );
}
