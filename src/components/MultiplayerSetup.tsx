import { useState } from 'react';
import type { Topic, GameDifficulty } from '../types';
import { TOPIC_META, GAME_DIFFICULTY_CONFIGS } from '../data/levels';
import { playSound } from '../lib/sounds';

interface Props {
  onStart: (playerNames: [string, string], topic: Topic, gd: GameDifficulty) => void;
  onBack: () => void;
}

const TOPICS = Object.entries(TOPIC_META) as [Topic, typeof TOPIC_META[Topic]][];
const DIFFICULTIES: GameDifficulty[] = ['easy', 'intermediate', 'hard', 'professional'];

export default function MultiplayerSetup({ onStart, onBack }: Props) {
  const [p1, setP1] = useState('Player 1');
  const [p2, setP2] = useState('Player 2');
  const [topic, setTopic] = useState<Topic>('math');
  const [gd, setGd] = useState<GameDifficulty>('easy');

  const handleStart = () => {
    const name1 = p1.trim() || 'Player 1';
    const name2 = p2.trim() || 'Player 2';
    playSound('click');
    onStart([name1, name2], topic, gd);
  };

  const cfg = GAME_DIFFICULTY_CONFIGS[gd];

  return (
    <div className="mp-setup-screen">
      <header className="mp-setup-header">
        <button className="btn-ghost" onClick={() => { playSound('click'); onBack(); }}>← Back</button>
        <div className="mp-setup-title">
          <span className="section-tag">// 2-Player</span>
          <h1 className="page-heading">Multiplayer Setup</h1>
        </div>
      </header>

      <div className="mp-setup-body">

        {/* ── Player names ── */}
        <section className="mp-section">
          <h2 className="mp-section-label">// Players</h2>
          <div className="mp-names-row">
            <div className="mp-name-field">
              <label className="mp-field-label">Player 1</label>
              <input
                className="mp-input"
                value={p1}
                maxLength={20}
                onChange={e => setP1(e.target.value)}
                placeholder="Player 1"
              />
            </div>
            <div className="mp-vs">VS</div>
            <div className="mp-name-field">
              <label className="mp-field-label">Player 2</label>
              <input
                className="mp-input"
                value={p2}
                maxLength={20}
                onChange={e => setP2(e.target.value)}
                placeholder="Player 2"
              />
            </div>
          </div>
        </section>

        {/* ── Topic ── */}
        <section className="mp-section">
          <h2 className="mp-section-label">// Topic</h2>
          <div className="mp-topic-grid">
            {TOPICS.map(([key, meta]) => (
              <button
                key={key}
                className={`mp-option-btn ${topic === key ? 'mp-option-selected' : ''}`}
                style={{ '--opt-color': meta.color } as React.CSSProperties}
                onClick={() => { playSound('click'); setTopic(key); }}
              >
                <span className="mp-option-icon">{meta.icon}</span>
                <span className="mp-option-label">{meta.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── Difficulty ── */}
        <section className="mp-section">
          <h2 className="mp-section-label">// Difficulty</h2>
          <div className="mp-diff-row">
            {DIFFICULTIES.map(key => {
              const c = GAME_DIFFICULTY_CONFIGS[key];
              return (
                <button
                  key={key}
                  className={`mp-diff-btn ${gd === key ? 'mp-diff-selected' : ''}`}
                  style={{ '--opt-color': c.color } as React.CSSProperties}
                  onClick={() => { playSound('click'); setGd(key); }}
                >
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>

          {/* Selected difficulty summary */}
          <div className="mp-diff-summary">
            <span>{cfg.lives === 1 ? '❤️' : cfg.lives === 2 ? '❤️❤️' : '❤️❤️❤️'} {cfg.lives} {cfg.lives === 1 ? 'life' : 'lives'}</span>
            <span>·</span>
            <span>{cfg.blocksToWin} blocks to win</span>
            <span>·</span>
            <span>{cfg.scoreMultiplier}× score</span>
            <span>·</span>
            <span>{cfg.multipleChoice ? '4-choice' : 'Free text'}</span>
            <span>·</span>
            <span>{cfg.questionTimeLimit}s timer</span>
          </div>
        </section>

        {/* ── Start button ── */}
        <button className="btn btn-primary btn-start-mp" onClick={handleStart}>
          Start Match →
        </button>
      </div>
    </div>
  );
}
