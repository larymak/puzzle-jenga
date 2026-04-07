import type { Topic, GameDifficulty } from '../types';
import { GAME_DIFFICULTY_CONFIGS, TOPIC_META } from '../data/levels';
import { playSound } from '../lib/sounds';

interface Props {
  topic: Topic;
  onSelect: (gd: GameDifficulty) => void;
  onBack: () => void;
}

const DIFFICULTIES: GameDifficulty[] = ['easy', 'intermediate', 'hard', 'professional'];

export default function DifficultySelector({ topic, onSelect, onBack }: Props) {
  const topicMeta = TOPIC_META[topic];

  return (
    <div className="difficulty-screen">
      <header className="diff-header">
        <button className="btn-ghost" onClick={() => { playSound('click'); onBack(); }}>
          ← Topics
        </button>
        <div className="diff-topic-badge" style={{ '--card-color': topicMeta.color } as React.CSSProperties}>
          <span>{topicMeta.icon}</span>
          <span>{topicMeta.label}</span>
        </div>
      </header>

      <div className="diff-hero">
        <h1 className="game-title">
          <span className="title-accent">Choose</span> Difficulty
        </h1>
        <p className="game-tagline">How hard do you want the questions?</p>
      </div>

      <div className="diff-grid">
        {DIFFICULTIES.map((key, i) => {
          const cfg = GAME_DIFFICULTY_CONFIGS[key];
          const hearts = Array.from({ length: cfg.lives }, () => '❤️').join(' ');
          return (
            <button
              key={key}
              className="diff-card"
              style={{
                '--dc-color': cfg.color,
                animationDelay: `${i * 0.08}s`,
              } as React.CSSProperties}
              onClick={() => { playSound('click'); onSelect(key); }}
            >
              <div className="dc-icon">{cfg.icon}</div>
              <div className="dc-label">{cfg.label}</div>
              <div className="dc-tagline">{cfg.tagline}</div>
              <div className="dc-desc">{cfg.description}</div>

              <div className="dc-stats">
                <div className="dc-stat">
                  <span className="dc-stat-key">Lives</span>
                  <span className="dc-stat-val">{hearts}</span>
                </div>
                <div className="dc-stat">
                  <span className="dc-stat-key">Blocks to win</span>
                  <span className="dc-stat-val">{cfg.blocksToWin}</span>
                </div>
                <div className="dc-stat">
                  <span className="dc-stat-key">Hints</span>
                  <span className="dc-stat-val">
                    {cfg.hintsAllowed ? `✓ (−${cfg.hintPenalty} pts)` : '✗ Not available'}
                  </span>
                </div>
                <div className="dc-stat">
                  <span className="dc-stat-key">Score multiplier</span>
                  <span className="dc-stat-val dc-multi">{cfg.scoreMultiplier}×</span>
                </div>
              </div>

              <div className="dc-cta">Select →</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
