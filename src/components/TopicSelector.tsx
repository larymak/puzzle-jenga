import { useState, useEffect } from 'react';
import type { Topic, PlayerStats } from '../types';
import { TOPIC_META, ACHIEVEMENTS } from '../data/levels';
import { getXPTitle, getNextXPTitle, xpProgress, XP_TITLES, POWERUP_UNLOCKS } from '../data/levels';
import { playSound } from '../lib/sounds';
import { getDailyChallengeSeed, loadDailyRecord, secondsUntilMidnight, DAILY_MAX_ATTEMPTS } from '../lib/persistence';
import AnimatedBackground from './AnimatedBackground';

interface Props {
  onSelect: (topic: Topic) => void;
  onDailyChallenge: () => void;
  onMultiplayer: () => void;
  onStudyMode: () => void;
  bestScore: number;
  playerStats: PlayerStats;
  newAchievements?: string[];
  studyMode?: boolean;
}

function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

const TOPICS = Object.entries(TOPIC_META) as [Topic, typeof TOPIC_META[Topic]][];

export default function TopicSelector({
  onSelect, onDailyChallenge, onMultiplayer, onStudyMode,
  bestScore, playerStats, newAchievements = [], studyMode = false,
}: Props) {
  const currentTitle = getXPTitle(playerStats.totalXP);
  const nextTitle    = getNextXPTitle(playerStats.totalXP);
  const progress     = xpProgress(playerStats.totalXP);

  const daily        = loadDailyRecord();
  const attemptsLeft = Math.max(0, DAILY_MAX_ATTEMPTS - daily.attemptsUsed);
  const dailySeed    = getDailyChallengeSeed();
  const dailyTopic   = TOPIC_META[dailySeed.topic];
  const canPlayDaily = attemptsLeft > 0;

  const [countdown, setCountdown] = useState(secondsUntilMidnight());
  useEffect(() => {
    if (canPlayDaily) return;
    const id = setInterval(() => setCountdown(secondsUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, [canPlayDaily]);

  // Animate XP bar from 0 → actual progress on mount
  const [displayProgress, setDisplayProgress] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setDisplayProgress(progress), 120);
    return () => clearTimeout(t);
  }, [progress]);

  // Unlock descriptions for power-ups
  const xp = playerStats.totalXP;
  const unlockedPowerUps = [
    xp >= POWERUP_UNLOCKS.extraLife   && { icon: '❤️', name: 'Extra Life',   xp: POWERUP_UNLOCKS.extraLife },
    xp >= POWERUP_UNLOCKS.fiftyFifty  && { icon: '✂️', name: '50/50',        xp: POWERUP_UNLOCKS.fiftyFifty },
    xp >= POWERUP_UNLOCKS.freezeTimer && { icon: '❄️', name: 'Freeze Timer', xp: POWERUP_UNLOCKS.freezeTimer },
  ].filter(Boolean) as { icon: string; name: string; xp: number }[];

  // Unlocked achievements to show
  const unlockedAchievements = ACHIEVEMENTS.filter(a => playerStats.achievements.includes(a.id));

  if (studyMode) {
    return (
      <div className="home-screen">
        <AnimatedBackground />
        <div className="home-inner">
          <section className="home-hero" style={{ gridTemplateColumns: '1fr' }}>
            <div className="hero-left">
              <span className="mono-label">// Study Mode — pick a topic</span>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                <span className="hero-accent">Choose</span><br />a Subject
              </h1>
              <p className="hero-desc">Browse all questions with answers and explanations. No pressure, no timer.</p>
            </div>
          </section>

          <section className="home-section">
            <h2 className="mono-label">// Select Topic to Study</h2>
            <div className="topic-grid">
              {TOPICS.map(([key, meta], i) => (
                <button
                  key={key}
                  className="topic-card"
                  style={{ '--card-color': meta.color, animationDelay: `${i * 0.06}s` } as React.CSSProperties}
                  onClick={() => { playSound('click'); onSelect(key); }}
                >
                  <div className="tc-accent" style={{ background: meta.color }} />
                  <span className="tc-icon">{meta.icon}</span>
                  <span className="tc-label">{meta.label}</span>
                  <span className="tc-desc">{meta.description}</span>
                  <span className="tc-cta">Study {meta.label} →</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="home-screen">
      <AnimatedBackground />

      <div className="home-inner">

        {/* ════════════════════════════════════════
            HERO — two-column layout
        ════════════════════════════════════════ */}
        <section className="home-hero">

          {/* Left col */}
          <div className="hero-left">
            <span className="mono-label">// Educational · Gamified · Free</span>

            <h1 className="hero-title">
              <span className="hero-accent">Puzzle</span>
              <br />Jenga
            </h1>

            <p className="hero-desc">
              Answer questions. Remove blocks from the tower.<br />
              Don't let it fall before you win.
            </p>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-num">198+</span>
                <span className="hero-stat-lbl">Questions</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">7</span>
                <span className="hero-stat-lbl">Subjects</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">4</span>
                <span className="hero-stat-lbl">Difficulty Levels</span>
              </div>
            </div>
          </div>

          {/* Right col — player card */}
          <div className="hero-right">
            <div className="player-card">
              <div className="player-card-header">
                <span className="mono-label">// Your Progress</span>
              </div>

              <div className="player-card-title-row">
                <span className="player-title-badge" style={{ '--title-color': currentTitle.color } as React.CSSProperties}>
                  {currentTitle.icon} {currentTitle.title}
                </span>
                {playerStats.streak > 0 && (
                  <span className="streak-chip">
                    🔥 {playerStats.streak} day{playerStats.streak !== 1 ? 's' : ''}
                    {playerStats.streak >= 3 && (
                      <span className="streak-bonus-chip">
                        +{playerStats.streak >= 14 ? 30 : playerStats.streak >= 7 ? 20 : 10}%
                      </span>
                    )}
                  </span>
                )}
              </div>

              <div className="xp-section">
                <div className="xp-row">
                  <span className="xp-count">{playerStats.totalXP.toLocaleString()} XP</span>
                  {nextTitle
                    ? <span className="xp-next">{nextTitle.title} in {(nextTitle.minXP - playerStats.totalXP).toLocaleString()} XP</span>
                    : <span className="xp-next" style={{ color: currentTitle.color }}>Max Rank</span>
                  }
                </div>
                <div className="xp-track">
                  <div
                    className="xp-fill"
                    style={{
                      width: `${displayProgress * 100}%`,
                      '--title-color': currentTitle.color,
                      transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
                    } as React.CSSProperties}
                  />
                </div>
                <div className="xp-pips">
                  {XP_TITLES.map(t => (
                    <span
                      key={t.title}
                      className={`xp-pip ${playerStats.totalXP >= t.minXP ? 'xp-pip-done' : ''}`}
                      style={{ '--pip-color': t.color } as React.CSSProperties}
                      title={`${t.icon} ${t.title} — ${t.minXP} XP`}
                    />
                  ))}
                </div>
              </div>

              {/* Unlocked power-ups */}
              {unlockedPowerUps.length > 0 && (
                <div className="player-powerups">
                  <span className="player-pu-label mono-label">// Power-ups Unlocked</span>
                  <div className="player-pu-row">
                    {unlockedPowerUps.map(p => (
                      <span key={p.name} className="player-pu-chip" title={p.name}>
                        {p.icon} {p.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {bestScore > 0 && (
                <div className="player-best">
                  🏆 Best Score: <strong>{bestScore.toLocaleString()}</strong>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            ACHIEVEMENTS (if any unlocked)
        ════════════════════════════════════════ */}
        {unlockedAchievements.length > 0 && (
          <section className="home-section">
            <h2 className="mono-label">// Achievements</h2>
            <div className="achievements-grid">
              {unlockedAchievements.map(a => (
                <div key={a.id} className={`achievement-badge ${newAchievements.includes(a.id) ? 'achievement-new' : ''}`}>
                  <span className="ach-icon">{a.icon}</span>
                  <div className="ach-body">
                    <span className="ach-title">{a.title}</span>
                    <span className="ach-desc">{a.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ════════════════════════════════════════
            QUICK PLAY CARDS
        ════════════════════════════════════════ */}
        <section className="home-section">
          <h2 className="mono-label">// Quick Play</h2>

          <div className="quickplay-grid">

            {/* Daily challenge */}
            <div className={`qp-card qp-daily ${daily.completed ? 'qp-done' : ''} ${!canPlayDaily ? 'qp-locked' : ''}`}>
              <div className="qp-card-icon">📅</div>
              <div className="qp-card-body">
                <div className="qp-card-title">Daily Challenge</div>
                <div className="qp-card-sub">
                  {dailyTopic.icon} {dailyTopic.label}
                </div>
                <div className="qp-card-meta">
                  {daily.completed && <span className="tag tag-green">✅ Completed</span>}
                  {!daily.completed && canPlayDaily && <span className="tag tag-yellow">{attemptsLeft} attempt{attemptsLeft !== 1 ? 's' : ''} left</span>}
                  {!canPlayDaily && !daily.completed && <span className="tag tag-muted">Resets in {formatCountdown(countdown)}</span>}
                </div>
                {daily.bestScore > 0 && <div className="qp-best">Best: {daily.bestScore.toLocaleString()}</div>}
              </div>
              <button
                className={`btn ${canPlayDaily ? 'btn-primary' : 'btn-ghost'}`}
                disabled={!canPlayDaily}
                onClick={() => { if (canPlayDaily) { playSound('click'); onDailyChallenge(); } }}
              >
                {daily.completed ? 'Retry' : canPlayDaily ? 'Play →' : 'Locked'}
              </button>
            </div>

            {/* Multiplayer */}
            <button className="qp-card qp-mp" onClick={() => { playSound('click'); onMultiplayer(); }}>
              <div className="qp-card-icon">🎮</div>
              <div className="qp-card-body">
                <div className="qp-card-title">2-Player Mode</div>
                <div className="qp-card-sub">Same device, take turns</div>
                <div className="qp-card-meta">
                  <span className="tag tag-purple">Hot-seat</span>
                </div>
              </div>
              <span className="qp-arrow">→</span>
            </button>

            {/* Study Mode */}
            <button className="qp-card qp-study" onClick={() => { playSound('click'); onStudyMode(); }}>
              <div className="qp-card-icon">📚</div>
              <div className="qp-card-body">
                <div className="qp-card-title">Study Mode</div>
                <div className="qp-card-sub">Browse Q&A with explanations</div>
                <div className="qp-card-meta">
                  <span className="tag tag-green">No timer · No lives</span>
                </div>
              </div>
              <span className="qp-arrow">→</span>
            </button>

          </div>
        </section>

        {/* ════════════════════════════════════════
            TOPIC GRID
        ════════════════════════════════════════ */}
        <section className="home-section">
          <h2 className="mono-label">// Choose a Topic</h2>

          <div className="topic-grid">
            {TOPICS.map(([key, meta], i) => (
              <button
                key={key}
                className="topic-card"
                style={{ '--card-color': meta.color, animationDelay: `${i * 0.06}s` } as React.CSSProperties}
                onClick={() => { playSound('click'); onSelect(key); }}
              >
                <div className="tc-accent" style={{ background: meta.color } as React.CSSProperties} />
                <span className="tc-icon">{meta.icon}</span>
                <span className="tc-label">{meta.label}</span>
                <span className="tc-desc">{meta.description}</span>
                <span className="tc-cta">Play {meta.label} →</span>
              </button>
            ))}
          </div>
        </section>

        <footer className="home-footer">
          <span className="mono-label">// Remove blocks to win · Difficulty adapts · XP saved locally</span>
        </footer>

      </div>
    </div>
  );
}
