import { useState, useEffect, useRef } from 'react';
import type { Question, Difficulty } from '../types';
import { playSound } from '../lib/sounds';

interface Props {
  question: Question;
  difficulty: Difficulty;
  hintVisible: boolean;
  hintsAllowed: boolean;
  choices: string[] | null;   // null = free-text, array = multiple choice
  onShowHint: () => void;
  onSubmit: (answer: string) => void;
  onDismiss: () => void;
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuestionModal({
  question, difficulty, hintVisible, hintsAllowed, choices,
  onShowHint, onSubmit, onDismiss,
}: Props) {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'error'>('idle');
  const [selected, setSelected] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAnswer('');
    setFeedback('idle');
    setSelected(null);
    if (!choices) setTimeout(() => inputRef.current?.focus(), 100);
  }, [question.id]);

  // Free-text submit
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) { setFeedback('error'); return; }
    onSubmit(answer.trim());
    setAnswer('');
    setFeedback('idle');
  };

  // Multiple-choice click — immediate submit
  const handleChoiceClick = (choice: string) => {
    setSelected(choice);
    // Brief visual delay so the selection registers visually before the modal closes
    setTimeout(() => onSubmit(choice), 160);
  };

  const handleHint = () => {
    playSound('hint');
    onShowHint();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        {/* ── Header ── */}
        <div className="modal-header">
          <div className="modal-meta">
            <span className={`diff-pill diff-${difficulty}`}>{DIFFICULTY_LABEL[difficulty]}</span>
            <span className="topic-pill">{question.topic.toUpperCase()}</span>
            {choices && <span className="mc-badge">4 Choices</span>}
          </div>
          <button className="modal-close" onClick={onDismiss} aria-label="Close">✕</button>
        </div>

        {/* ── Question ── */}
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
          /* Multiple-choice */
          <div className="choices-grid">
            {choices.map((choice, i) => (
              <button
                key={choice}
                className={`choice-btn ${selected === choice ? 'choice-selected' : ''}`}
                onClick={() => handleChoiceClick(choice)}
                disabled={selected !== null}
              >
                <span className="choice-label">{OPTION_LABELS[i]}</span>
                <span className="choice-text">{choice}</span>
              </button>
            ))}
          </div>
        ) : (
          /* Free-text */
          <form className="modal-form" onSubmit={handleTextSubmit} noValidate>
            <div className={`input-wrap ${feedback === 'error' ? 'input-error' : ''}`}>
              <input
                ref={inputRef}
                type="text"
                className="answer-input"
                placeholder="Type your answer here…"
                value={answer}
                onChange={e => { setAnswer(e.target.value); setFeedback('idle'); }}
                autoComplete="off"
                spellCheck={false}
              />
              {feedback === 'error' && <span className="input-error-msg">Please enter an answer.</span>}
            </div>

            <div className="modal-actions">
              {hintsAllowed && !hintVisible && (
                <button type="button" className="btn btn-hint" onClick={handleHint}>
                  💡 Hint
                </button>
              )}
              {!hintsAllowed && (
                <span className="no-hints-badge">💀 No hints in Professional</span>
              )}
              <button type="submit" className="btn btn-primary">Submit →</button>
            </div>
          </form>
        )}

        {/* ── Footer note ── */}
        <p className="modal-note">
          {choices
            ? 'Click an option to answer — choose carefully!'
            : hintVisible
              ? '⚠️ Hint used — reduced points for this block'
              : hintsAllowed
                ? 'Using a hint reduces your score'
                : 'Professional mode — no hints available'}
        </p>
      </div>
    </div>
  );
}
