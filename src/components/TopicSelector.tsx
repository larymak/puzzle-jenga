import type { Topic } from '../types';
import { TOPIC_META } from '../data/levels';
import { playSound } from '../lib/sounds';
import AnimatedBackground from './AnimatedBackground';

interface Props {
  onSelect: (topic: Topic) => void;
  bestScore: number;
}

export default function TopicSelector({ onSelect, bestScore }: Props) {
  const topics = Object.entries(TOPIC_META) as [Topic, typeof TOPIC_META[Topic]][];

  return (
    <div className="topic-screen">
      <AnimatedBackground />

      <div className="topic-screen-inner">
        <header className="game-header">
          <div className="title-glow-wrap">
            <h1 className="game-title hero-title">
              <span className="title-accent">Puzzle</span> Jenga
            </h1>
            <div className="title-underline" />
          </div>
          <p className="game-tagline">Answer questions. Remove blocks. Don't let it fall.</p>

          {bestScore > 0 && (
            <div className="best-score-badge">
              🏆 Best Score: <strong>{bestScore}</strong>
            </div>
          )}
        </header>

        <section className="topic-section">
          <h2 className="section-title">Choose a Topic</h2>
          <div className="topic-grid">
            {topics.map(([key, meta], i) => (
              <button
                key={key}
                className="topic-card"
                style={{
                  '--card-color': meta.color,
                  animationDelay: `${i * 0.1}s`,
                } as React.CSSProperties}
                onClick={() => { playSound('click'); onSelect(key); }}
              >
                <span className="topic-icon">{meta.icon}</span>
                <span className="topic-label">{meta.label}</span>
                <span className="topic-desc">{meta.description}</span>
                <span className="topic-cta">Play →</span>
              </button>
            ))}
          </div>
        </section>

        <footer className="topic-footer">
          <p>Remove blocks to win · Difficulty adapts to you · Score saved locally</p>
        </footer>
      </div>
    </div>
  );
}
