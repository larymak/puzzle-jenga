import { useState, useEffect, useRef } from 'react';
import type { Question, Difficulty, PowerUpState } from '../types';
import { playSound } from '../lib/sounds';
import { checkAnswer } from '../data/questions';

interface Props {
  question: Question;
  difficulty: Difficulty;
  hintVisible: boolean;
  hintsAllowed: boolean;
  choices: string[] | null;
  timeLimit: number;
  eliminatedChoices: string[];
  powerUps: PowerUpState;
  currentPlayerName?: string;
  onShowHint: () => void;
  onSubmit: (answer: string) => void;
  onDismiss: () => void;
  onUseFiftyFifty: () => void;
  onUseFreezeTimer: () => void;
  onUseExtraLife: () => void;
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuestionModal({
  question, difficulty, hintVisible, hintsAllowed, choices,
  timeLimit, eliminatedChoices, powerUps,
  currentPlayerName, onShowHint, onSubmit, onDismiss,
  onUseFiftyFifty, onUseFreezeTimer, onUseExtraLife,
}: Props) {
  const [answer, setAnswer]       = useState('');
  const [feedback, setFeedback]   = useState<'idle' | 'error'>('idle');
  const [selected, setSelected]   = useState<string | null>(null);
  const [timeLeft, setTimeLeft]   = useState(timeLimit);
  const [frozen, setFrozen]       = useState(false);
  const [frozenLeft, setFrozenLeft] = useState(0);
  const [expired, setExpired]     = useState(false);
  // result flash: shown briefly after answering to display explanation
  const [result, setResult]       = useState<{ correct: boolean } | null>(null);

  const inputRef   = useRef<HTMLInputElement>(null);
  const timerRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const frozenRef  = useRef<ReturnType<typeof setInterval> | null>(null);

  // Reset state whenever question changes
  useEffect(() => {
    setAnswer('');
    setFeedback('idle');
    setSelected(null);
    setExpired(false);
    setFrozen(false);
    setFrozenLeft(0);
    setResult(null);
    setTimeLeft(timeLimit);
    if (!choices) setTimeout(() => inputRef.current?.focus(), 80);
  }, [question.id, timeLimit]);

  // Countdown tick
  useEffect(() => {
    if (timeLimit === 0 || frozen) return;
    if (expired || selected !== null || result !== null) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setExpired(true);
          playSound('wrong');
          setTimeout(() => onSubmit('__timeout__'), 600);
          return 0;
        }
        if (prev <= 6) playSound('click');
        return prev - 1;
      });
    }, 1000);

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [question.id, expired, selected, frozen, result]);

  // Freeze timer countdown
  useEffect(() => {
    if (!frozen) return;
    frozenRef.current = setInterval(() => {
      setFrozenLeft(prev => {
        if (prev <= 1) {
          clearInterval(frozenRef.current!);
          setFrozen(false);
          setFrozenLeft(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (frozenRef.current) clearInterval(frozenRef.current); };
  }, [frozen]);

  const handleFreeze = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setFrozen(true);
    setFrozenLeft(5);
    onUseFreezeTimer();
  };

  /** Submit and show brief result flash with explanation */
  const doSubmit = (ans: string) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (frozenRef.current) clearInterval(frozenRef.current);
    const correct = checkAnswer(ans, question);
    setResult({ correct });
    const delay = question.explanation ? 2000 : 400;
    setTimeout(() => {
      onSubmit(ans);
      setResult(null);
    }, delay);
  };

  // Free-text submit
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (expired || result) return;
    if (!answer.trim()) { setFeedback('error'); return; }
    doSubmit(answer.trim());
    setAnswer('');
    setFeedback('idle');
  };

  // MC click
  const handleChoiceClick = (choice: string) => {
    if (expired || selected !== null || result) return;
    setSelected(choice);
    doSubmit(choice);
  };

  const handleHint = () => {
    playSound('hint');
    onShowHint();
  };

  // Timer display
  const timerPct    = timeLimit > 0 ? (timeLeft / timeLimit) * 100 : 100;
  const timerColor  = timeLeft > timeLimit * 0.5
    ? 'var(--fcc-green-bright)'
    : timeLeft > timeLimit * 0.25
      ? 'var(--fcc-yellow)'
      : 'var(--fcc-red-bright)';
  const timerUrgent = timeLeft <= 5 && timeLimit > 0 && !expired && !frozen;

  const hasAnyPowerUp = powerUps.extraLife || powerUps.fiftyFifty || powerUps.freezeTimer;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        {/* ── Header ── */}
        <div className="modal-header">
          <div className="modal-meta">
            <span className={`diff-pill diff-${difficulty}`}>{DIFFICULTY_LABEL[difficulty]}</span>
            <span className="topic-pill">{question.topic.toUpperCase()}</span>
            {choices && <span className="mc-badge">4 Choices</span>}
            {currentPlayerName && <span className="mp-player-pill">🎮 {currentPlayerName}</span>}
          </div>
          <button className="modal-close" onClick={onDismiss} aria-label="Close">✕</button>
        </div>

        {/* ── Timer bar ── */}
        {timeLimit > 0 && (
          <div className="timer-wrap" aria-live="polite">
            <div className="timer-track">
              <div
                className={`timer-fill ${timerUrgent ? 'timer-urgent' : ''}`}
                style={{
                  width: frozen ? `${timerPct}%` : `${timerPct}%`,
                  background: frozen ? 'var(--fcc-blue)' : timerColor,
                  transition: (expired || frozen) ? 'none' : 'width 1s linear, background 0.4s ease',
                }}
              />
            </div>
            <span
              className={`timer-label ${timerUrgent ? 'timer-label-urgent' : ''}`}
              style={{ color: frozen ? 'var(--fcc-blue)' : timerColor }}
            >
              {frozen ? `❄️ ${frozenLeft}s` : expired ? '⏰ Time up!' : `${timeLeft}s`}
            </span>
          </div>
        )}

        {/* ── Result flash (explanation) ── */}
        {result && (
          <div className={`result-flash ${result.correct ? 'result-flash-correct' : 'result-flash-wrong'}`}>
            <span className="result-flash-icon">{result.correct ? '✓' : '✗'}</span>
            <div className="result-flash-body">
              <span className="result-flash-verdict">{result.correct ? 'Correct!' : 'Wrong!'}</span>
              {question.explanation && (
                <span className="result-flash-explanation">{question.explanation}</span>
              )}
            </div>
          </div>
        )}

        {/* ── Question ── */}
        {!result && (
          <>
            <div className="modal-body">
              <p className="question-label">Question</p>
              <h2 className="question-text">{question.question}</h2>

              {hintVisible && (
                <div className="hint-box" role="note">
                  <span className="hint-icon">💡</span>
                  <span>{question.hint}</span>
                </div>
              )}
            </div>

            {/* ── Answer area ── */}
            {choices ? (
              <div className="choices-grid">
                {choices.map((choice, i) => {
                  const eliminated = eliminatedChoices.includes(choice);
                  return (
                    <button
                      key={choice}
                      className={`choice-btn ${selected === choice ? 'choice-selected' : ''} ${eliminated ? 'choice-eliminated' : ''}`}
                      onClick={() => !eliminated && handleChoiceClick(choice)}
                      disabled={selected !== null || expired || eliminated}
                    >
                      <span className="choice-label">{OPTION_LABELS[i]}</span>
                      <span className="choice-text">{eliminated ? '—' : choice}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleTextSubmit} noValidate>
                <div className={`input-wrap ${feedback === 'error' ? 'input-error' : ''}`}>
                  <input
                    ref={inputRef}
                    type="text"
                    className="answer-input"
                    placeholder={expired ? 'Time is up!' : 'Type your answer here…'}
                    value={answer}
                    disabled={expired}
                    onChange={e => { setAnswer(e.target.value); setFeedback('idle'); }}
                    autoComplete="off"
                    spellCheck={false}
                  />
                  {feedback === 'error' && <span className="input-error-msg">Please enter an answer.</span>}
                </div>

                <div className="modal-actions">
                  {hintsAllowed && !hintVisible && !expired && (
                    <button type="button" className="btn btn-hint" onClick={handleHint}>
                      💡 Hint
                    </button>
                  )}
                  {!hintsAllowed && (
                    <span className="no-hints-badge">💀 No hints</span>
                  )}
                  <button type="submit" className="btn btn-primary" disabled={expired}>
                    Submit →
                  </button>
                </div>
              </form>
            )}

            {/* ── Power-up bar ── */}
            {hasAnyPowerUp && (
              <div className="powerup-bar">
                <span className="powerup-bar-label mono-label">// Power-ups</span>
                <div className="powerup-btns">
                  {powerUps.extraLife && (
                    <button className="powerup-btn powerup-life" onClick={onUseExtraLife} title="Extra Life — +1 life">
                      ❤️ +Life
                    </button>
                  )}
                  {powerUps.fiftyFifty && choices && (
                    <button className="powerup-btn powerup-fifty" onClick={onUseFiftyFifty} title="50/50 — eliminate 2 wrong options">
                      ✂️ 50/50
                    </button>
                  )}
                  {powerUps.freezeTimer && timeLimit > 0 && !frozen && !expired && (
                    <button className="powerup-btn powerup-freeze" onClick={handleFreeze} title="Freeze Timer — pause for 5 seconds">
                      ❄️ Freeze
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ── Footer note ── */}
            <p className="modal-note">
              {expired
                ? '⏰ Time ran out — this counts as a wrong answer'
                : frozen
                  ? '❄️ Timer frozen — use your time wisely!'
                  : choices
                    ? 'Click an option to answer — choose carefully!'
                    : hintVisible
                      ? '⚠️ Hint used — reduced points for this block'
                      : hintsAllowed
                        ? 'Using a hint reduces your score'
                        : 'Professional mode — no hints available'}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
