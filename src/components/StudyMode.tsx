import { useState, useMemo, useCallback } from 'react';
import type { Topic, Difficulty } from '../types';
import { TOPIC_META } from '../data/levels';
import { getAllTopicQuestions, getDailyStudySet, shuffleQuestions } from '../data/questions';
import { playSound } from '../lib/sounds';

interface Props {
  topic: Topic;
  onFinish: () => void;
}

const DIFFICULTY_ORDER: Difficulty[] = ['easy', 'medium', 'hard'];
const DIFFICULTY_LABEL: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const DIFFICULTY_COLOR: Record<Difficulty, string> = {
  easy: 'var(--fcc-green-bright)',
  medium: 'var(--fcc-yellow)',
  hard: 'var(--fcc-red-bright)',
};

type StudyMode = 'all' | 'easy' | 'medium' | 'hard' | 'shuffle' | 'daily';

function todayLabel(): string {
  const d = new Date();
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function StudyMode({ topic, onFinish }: Props) {
  const meta = TOPIC_META[topic];

  const allQuestions = useMemo(() => getAllTopicQuestions(topic), [topic]);
  const dailySet     = useMemo(() => getDailyStudySet(topic), [topic]);

  const [mode, setMode]         = useState<StudyMode>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0); // bump to reshuffle
  const [index, setIndex]       = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone]         = useState(false);

  // Build the active deck based on mode
  const deck = useMemo(() => {
    if (mode === 'daily')   return dailySet;
    if (mode === 'shuffle') return shuffleQuestions(allQuestions); // shuffleSeed triggers recompute
    if (mode === 'all')     return allQuestions;
    return allQuestions.filter(q => q.difficulty === mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, allQuestions, dailySet, shuffleSeed]);

  const question = deck[index] ?? null;
  const total    = deck.length;
  const isLast   = index === total - 1;

  const reset = useCallback(() => {
    setIndex(0);
    setRevealed(false);
    setDone(false);
  }, []);

  const handleMode = (m: StudyMode) => {
    playSound('click');
    setMode(m);
    reset();
  };

  const handleNext = () => {
    if (isLast) { playSound('win'); setDone(true); }
    else { playSound('click'); setRevealed(false); setIndex(i => i + 1); }
  };

  const handlePrev = () => {
    playSound('click');
    setRevealed(false);
    setIndex(i => Math.max(0, i - 1));
  };

  const handleReshuffle = () => {
    playSound('click');
    setShuffleSeed(s => s + 1);
    reset();
  };

  const restartDeck = () => {
    playSound('click');
    reset();
  };

  // ── Completion screen ───────────────────────────────────────────────────────
  if (done) {
    const easyCount = deck.filter(q => q.difficulty === 'easy').length;
    const medCount  = deck.filter(q => q.difficulty === 'medium').length;
    const hardCount = deck.filter(q => q.difficulty === 'hard').length;

    const deckLabel =
      mode === 'daily'   ? `📅 Daily set — ${todayLabel()}` :
      mode === 'shuffle' ? '🔀 Shuffled deck' :
      mode === 'all'     ? 'All questions' :
      `${DIFFICULTY_LABEL[mode as Difficulty]} questions`;

    return (
      <div className="study-screen">
        <header className="study-header">
          <div className="study-header-left">
            <button className="btn-ghost" onClick={() => { playSound('click'); onFinish(); }}>← Back</button>
            <div className="study-topic-pill" style={{ '--card-color': meta.color } as React.CSSProperties}>
              <span>{meta.icon}</span><span>{meta.label}</span>
            </div>
          </div>
          <span className="study-counter mono-label">{total} / {total}</span>
        </header>

        <div className="study-complete-card">
          <span className="study-complete-icon">🎓</span>
          <span className="mono-label">// Session Complete</span>
          <h2 className="study-complete-title">You reviewed all {total} cards!</h2>
          <p className="study-complete-sub">
            {meta.icon} {meta.label} · {deckLabel}
            {mode === 'all' && ` · ${easyCount} Easy · ${medCount} Medium · ${hardCount} Hard`}
          </p>

          <div className="study-complete-tip">
            <span className="mono-label">// What's next?</span>
            <p>
              Test what you learned — play a <strong>{meta.label}</strong> game and see how many blocks you can remove!
              {mode === 'daily' && ' Come back tomorrow for a fresh daily set.'}
            </p>
          </div>

          <div className="study-complete-actions">
            <button className="btn btn-primary" onClick={restartDeck}>🔄 Restart</button>
            {mode !== 'shuffle' && (
              <button className="btn btn-secondary" onClick={() => handleMode('shuffle')}>🔀 Try Shuffle</button>
            )}
            <button className="btn btn-secondary" onClick={() => { playSound('click'); onFinish(); }}>🎮 Play Now</button>
          </div>
        </div>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="study-screen">
      {/* Header */}
      <header className="study-header">
        <div className="study-header-left">
          <button className="btn-ghost" onClick={() => { playSound('click'); onFinish(); }}>← Back</button>
          <div className="study-topic-pill" style={{ '--card-color': meta.color } as React.CSSProperties}>
            <span>{meta.icon}</span><span>{meta.label}</span>
          </div>
        </div>
        <span className="study-counter mono-label">{index + 1} / {total}</span>
      </header>

      {/* Mode tabs */}
      <div className="study-modes">
        <div className="study-filters">
          {(
            [
              { key: 'all',     label: 'All' },
              { key: 'easy',    label: 'Easy' },
              { key: 'medium',  label: 'Medium' },
              { key: 'hard',    label: 'Hard' },
              { key: 'shuffle', label: '🔀 Shuffle' },
              { key: 'daily',   label: '📅 Daily' },
            ] as { key: StudyMode; label: string }[]
          ).map(({ key, label }) => {
            const isActive = mode === key;
            const color = key === 'easy' ? DIFFICULTY_COLOR.easy
              : key === 'medium' ? DIFFICULTY_COLOR.medium
              : key === 'hard'   ? DIFFICULTY_COLOR.hard
              : key === 'shuffle' ? 'var(--fcc-purple)'
              : key === 'daily'   ? 'var(--fcc-yellow)'
              : undefined;
            return (
              <button
                key={key}
                className={`study-filter-btn ${isActive ? 'study-filter-active' : ''}`}
                style={isActive && color ? { '--filter-color': color } as React.CSSProperties : undefined}
                onClick={() => handleMode(key)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Daily label or reshuffle button */}
        {mode === 'daily' && (
          <span className="study-mode-meta mono-label">Today — {todayLabel()}</span>
        )}
        {mode === 'shuffle' && (
          <button className="study-reshuffle-btn" onClick={handleReshuffle} title="Shuffle again">
            ↻ New order
          </button>
        )}
      </div>

      {/* Card */}
      <div className="study-card-wrap">
        <div className="study-card">

          <div className="study-card-diff" style={{ color: DIFFICULTY_COLOR[question.difficulty] }}>
            <span className="study-diff-dot" style={{ background: DIFFICULTY_COLOR[question.difficulty] }} />
            {DIFFICULTY_LABEL[question.difficulty]}
          </div>

          <div className="study-card-question">
            <span className="study-q-label mono-label">// Question</span>
            <p className="study-q-text">{question.question}</p>
          </div>

          <div className={`study-card-answer ${revealed ? 'study-answer-visible' : ''}`}>
            <span className="study-a-label mono-label">// Answer</span>
            <p className="study-a-text">{question.answer}</p>
            {question.explanation && (
              <div className="study-explanation">
                <span className="study-exp-label">Why:</span>
                <span className="study-exp-text">{question.explanation}</span>
              </div>
            )}
          </div>

          {!revealed && question.hint && (
            <div className="study-hint">
              <span className="study-hint-icon">💡</span>
              <span className="study-hint-text">{question.hint}</span>
            </div>
          )}

          {!revealed && (
            <button
              className="btn btn-primary study-reveal-btn"
              onClick={() => { playSound('correct'); setRevealed(true); }}
            >
              Show Answer →
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="study-nav">
        <button className="btn btn-secondary" disabled={index === 0} onClick={handlePrev}>
          ← Prev
        </button>
        <div className="study-progress-dots">
          {deck.slice(Math.max(0, index - 3), index + 4).map((_, i) => {
            const realIdx = Math.max(0, index - 3) + i;
            return (
              <span
                key={realIdx}
                className={`study-dot ${realIdx === index ? 'study-dot-active' : ''}`}
                onClick={() => { setIndex(realIdx); setRevealed(false); }}
              />
            );
          })}
        </div>
        <button className={`btn ${isLast ? 'btn-primary' : 'btn-secondary'}`} onClick={handleNext}>
          {isLast ? '✓ Finish' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
