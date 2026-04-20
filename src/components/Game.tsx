import { useState, useEffect, useRef } from 'react';
import { useGameState } from '../hooks/useGameState';
import { playSound, setSoundMuted } from '../lib/sounds';
import { checkAnswer } from '../data/questions';
import { DIFFICULTY_RANK, GAME_DIFFICULTY_CONFIGS } from '../data/levels';
import TopicSelector from './TopicSelector';
import DifficultySelector from './DifficultySelector';
import MultiplayerSetup from './MultiplayerSetup';
import StudyMode from './StudyMode';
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
  } = useGameState();

  const [muted, setMuted]       = useState(false);
  const [falling, setFalling]   = useState(false);
  const [showResult, setShowResult] = useState(false);

  const {
    phase, topic, gameDifficulty, blocks, towerRows, currentQuestion, questionChoices,
    selectedBlock, score, bestScore, mistakes, maxMistakes, blocksRemoved, blocksToWin,
    difficulty, hintVisible, hintsAllowed, shaking, toast,
    playerStats, xpEarned, isDailyChallenge, multiplayer,
    blockHistory, powerUps, eliminatedChoices, newAchievements,
  } = state;

  // ─── Sound effects + tower fall on loss ──────────────────────────────────
  const prevPhaseRef = useRef(phase);
  const prevDiffRef  = useRef(difficulty);

  useEffect(() => {
    if (prevPhaseRef.current !== phase) {
      if (phase === 'won') {
        playSound('win');
        setShowResult(true);
      }
      if (phase === 'lost') {
        // Play lose sound, trigger fall, show result after animation
        playSound('lose');
        setFalling(true);
        setShowResult(false);
        setTimeout(() => {
          setFalling(false);
          setShowResult(true);
        }, 1200);
      }
      prevPhaseRef.current = phase;
    }
  }, [phase]);

  // Reset fall/result state when phase goes back to playing
  useEffect(() => {
    if (phase === 'playing') {
      setFalling(false);
      setShowResult(false);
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

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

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

  const handleBlockClick = (block: import('../types').Block) => {
    playSound('blockSelect');
    selectBlock(block);
  };

  // freeze timer shim: QuestionModal calls onUseFreezeTimer which needs a callback
  const handleFreezeTimer = () => {
    useFreezeTimer(() => { /* timer is managed entirely inside QuestionModal */ });
  };

  // ─── Phase routing ────────────────────────────────────────────────────────
  if (phase === 'topic-select') {
    return (
      <TopicSelector
        onSelect={selectTopic}
        onDailyChallenge={startDailyChallenge}
        onMultiplayer={goToMultiplayerSetup}
        onStudyMode={goToStudyTopicSelect}
        bestScore={bestScore}
        playerStats={playerStats}
        newAchievements={newAchievements}
      />
    );
  }

  if (phase === 'study-topic-select') {
    return (
      <TopicSelector
        onSelect={startStudy}
        onDailyChallenge={startDailyChallenge}
        onMultiplayer={goToMultiplayerSetup}
        onStudyMode={goToStudyTopicSelect}
        bestScore={bestScore}
        playerStats={playerStats}
        newAchievements={newAchievements}
        studyMode
      />
    );
  }

  if (phase === 'study') {
    return <StudyMode topic={topic!} onFinish={finishStudy} />;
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

  if (phase === 'multiplayer-setup') {
    return (
      <MultiplayerSetup
        onStart={startMultiplayer}
        onBack={goBackToTopics}
      />
    );
  }

  return (
    <div className="game-layout">
      <header className="play-header">
        <h1 className="game-title-sm">
          <span className="title-accent">Puzzle</span> Jenga
          {isDailyChallenge && <span className="daily-header-tag">📅 Daily</span>}
          {multiplayer.enabled && <span className="mp-header-tag">🎮 2P</span>}
        </h1>
        <div className="play-header-actions">
          {!multiplayer.enabled && (
            <button className="btn-ghost" onClick={goBackToDifficulty}>← Difficulty</button>
          )}
          <button className="btn-ghost" onClick={goBackToTopics}>← Topics</button>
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
          multiplayer={multiplayer}
          blockHistory={blockHistory}
          powerUps={powerUps}
          totalXP={playerStats.totalXP}
        />

        <main className="tower-area">
          <JengaTower
            blocks={blocks}
            towerRows={towerRows}
            selectedBlockId={selectedBlock?.id ?? null}
            onBlockClick={handleBlockClick}
            onAnimationEnd={finaliseBlockRemoval}
            shaking={shaking}
            falling={falling}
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
          timeLimit={GAME_DIFFICULTY_CONFIGS[gameDifficulty!].questionTimeLimit}
          eliminatedChoices={eliminatedChoices}
          powerUps={powerUps}
          onShowHint={showHint}
          onSubmit={handleSubmitAnswer}
          onDismiss={dismissQuestion}
          onUseFiftyFifty={useFiftyFifty}
          onUseFreezeTimer={handleFreezeTimer}
          onUseExtraLife={useExtraLife}
          currentPlayerName={multiplayer.enabled ? multiplayer.playerNames[multiplayer.currentPlayer] : undefined}
        />
      )}

      {(phase === 'won' || phase === 'lost') && showResult && (
        <GameResult
          won={phase === 'won'}
          topic={topic!}
          gameDifficulty={gameDifficulty!}
          score={score}
          bestScore={bestScore}
          blocksRemoved={blocksRemoved}
          xpEarned={xpEarned}
          isDailyChallenge={isDailyChallenge}
          playerStats={playerStats}
          multiplayer={multiplayer}
          newAchievements={newAchievements}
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
