import type { Difficulty, Topic } from '../types';
import { TOPIC_META } from '../data/levels';

interface Props {
  topic: Topic;
  score: number;
  bestScore: number;
  mistakes: number;
  maxMistakes: number;
  blocksRemoved: number;
  blocksToWin: number;
  difficulty: Difficulty;
  muted: boolean;
  onToggleMute: () => void;
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: '🟢 Easy',
  medium: '🟡 Medium',
  hard: '🔴 Hard',
};

export default function HUD({
  topic, score, bestScore, mistakes, maxMistakes,
  blocksRemoved, blocksToWin, difficulty, muted, onToggleMute,
}: Props) {
  const meta = TOPIC_META[topic];
  const hearts = Array.from({ length: maxMistakes }, (_, i) => i < maxMistakes - mistakes);
  const progress = Math.min((blocksRemoved / blocksToWin) * 100, 100);

  return (
    <aside className="hud">
      <div className="hud-topic" style={{ '--card-color': meta.color } as React.CSSProperties}>
        <span className="hud-topic-icon">{meta.icon}</span>
        <span className="hud-topic-label">{meta.label}</span>
        <button
          className="mute-btn"
          onClick={onToggleMute}
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </div>

      <div className="hud-block score-block">
        <span className="hud-label">Score</span>
        <span className="hud-value score-value">{score.toLocaleString()}</span>
      </div>

      {bestScore > 0 && (
        <div className="hud-block">
          <span className="hud-label">Best</span>
          <span className="hud-value hud-best">🏆 {bestScore.toLocaleString()}</span>
        </div>
      )}

      <div className="hud-block">
        <span className="hud-label">Lives</span>
        <div className="hearts">
          {hearts.map((alive, i) => (
            <span key={i} className={`heart ${alive ? 'heart-alive' : 'heart-lost'}`}>
              {alive ? '❤️' : '🖤'}
            </span>
          ))}
        </div>
      </div>

      <div className="hud-block">
        <span className="hud-label">Progress — {blocksRemoved}/{blocksToWin}</span>
        <div className="progress-bar-wrap">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="hud-block">
        <span className="hud-label">Question Difficulty</span>
        <span className={`difficulty-badge diff-${difficulty}`}>
          {DIFFICULTY_LABEL[difficulty]}
        </span>
      </div>

      <div className="hud-how-to">
        <p>Click a block to answer a question and remove it from the tower.</p>
      </div>
    </aside>
  );
}
