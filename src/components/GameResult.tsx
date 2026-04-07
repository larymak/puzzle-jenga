import type { Topic, GameDifficulty } from '../types';
import { TOPIC_META, GAME_DIFFICULTY_CONFIGS, DIFFICULTY_PROGRESSION, PROGRESSION_MESSAGES } from '../data/levels';
import { playSound } from '../lib/sounds';

interface Props {
  won: boolean;
  topic: Topic;
  gameDifficulty: GameDifficulty;
  score: number;
  bestScore: number;
  blocksRemoved: number;
  onRestart: () => void;
  onNextLevel: (gd: GameDifficulty) => void;
  onChangeTopic: () => void;
}

export default function GameResult({
  won, topic, gameDifficulty, score, bestScore, blocksRemoved,
  onRestart, onNextLevel, onChangeTopic,
}: Props) {
  const meta     = TOPIC_META[topic];
  const diffCfg  = GAME_DIFFICULTY_CONFIGS[gameDifficulty];
  const nextGD   = DIFFICULTY_PROGRESSION[gameDifficulty];
  const nextCfg  = nextGD ? GAME_DIFFICULTY_CONFIGS[nextGD] : null;
  const isNewBest = score >= bestScore && score > 0;
  const isChampion = won && gameDifficulty === 'professional';

  return (
    <div className="result-overlay">
      <div className="result-card">

        {/* Icon */}
        <div className={`result-icon-wrap ${won ? 'result-win-glow' : 'result-lose-glow'}`}>
          <span className="result-icon">
            {isChampion ? '👑' : won ? '🏆' : '💀'}
          </span>
        </div>

        {/* Title */}
        <h2 className={`result-title ${won ? 'result-win' : 'result-loss'}`}>
          {isChampion ? 'Champion!' : won ? 'Level Clear!' : 'Game Over'}
        </h2>

        {/* Topic + difficulty badges */}
        <div className="result-badges">
          <span className="result-topic-badge">{meta.icon} {meta.label}</span>
          <span className="result-diff-badge" style={{ '--dc-color': diffCfg.color } as React.CSSProperties}>
            {diffCfg.icon} {diffCfg.label}
          </span>
        </div>

        {isNewBest && won && <div className="new-best-badge">🌟 New Best Score!</div>}

        {/* Stats */}
        <div className="result-stats">
          <div className="stat-item">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score.toLocaleString()}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Best</span>
            <span className="stat-value">🏆 {bestScore.toLocaleString()}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Blocks</span>
            <span className="stat-value">{blocksRemoved}</span>
          </div>
        </div>

        <p className="result-message">
          {won
            ? PROGRESSION_MESSAGES[gameDifficulty]
            : 'The tower stood firm. Study up and try again!'}
        </p>

        {/* ── Next-level progression banner (win only, non-champion) ── */}
        {won && nextCfg && (
          <div className="next-level-banner" style={{ '--dc-color': nextCfg.color } as React.CSSProperties}>
            <div className="next-level-label">Next Challenge</div>
            <div className="next-level-info">
              <span className="next-level-icon">{nextCfg.icon}</span>
              <div>
                <div className="next-level-name">{nextCfg.label}</div>
                <div className="next-level-desc">{nextCfg.tagline}</div>
              </div>
            </div>
            <button
              className="btn btn-next-level"
              style={{ '--dc-color': nextCfg.color } as React.CSSProperties}
              onClick={() => { playSound('click'); onNextLevel(nextGD!); }}
            >
              Try {nextCfg.label} →
            </button>
          </div>
        )}

        {/* ── Champion banner ── */}
        {isChampion && (
          <div className="champion-banner">
            <p>🏆 You've conquered all four difficulty levels!</p>
            <p>Share your achievement with a friend and challenge them.</p>
          </div>
        )}

        {/* Actions */}
        <div className="result-actions">
          <button className="btn btn-primary" onClick={() => { playSound('click'); onRestart(); }}>
            🔄 Play Again
          </button>
          <button className="btn btn-secondary" onClick={() => { playSound('click'); onChangeTopic(); }}>
            🌐 Change Topic
          </button>
        </div>

      </div>
    </div>
  );
}
