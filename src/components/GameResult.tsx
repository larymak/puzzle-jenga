import { useState, useEffect } from 'react';
import type { Topic, GameDifficulty, PlayerStats, MultiplayerState } from '../types';
import { TOPIC_META, GAME_DIFFICULTY_CONFIGS, DIFFICULTY_PROGRESSION, PROGRESSION_MESSAGES, ACHIEVEMENTS } from '../data/levels';
import { getXPTitle, XP_PER_WIN, XP_DAILY_BONUS, xpProgress, XP_TITLES } from '../data/levels';
import { playSound } from '../lib/sounds';

interface Props {
  won: boolean;
  topic: Topic;
  gameDifficulty: GameDifficulty;
  score: number;
  bestScore: number;
  blocksRemoved: number;
  xpEarned: number;
  isDailyChallenge: boolean;
  playerStats: PlayerStats;
  multiplayer: MultiplayerState;
  newAchievements: string[];
  onRestart: () => void;
  onNextLevel: (gd: GameDifficulty) => void;
  onChangeTopic: () => void;
}

export default function GameResult({
  won, topic, gameDifficulty, score, bestScore, blocksRemoved,
  xpEarned, isDailyChallenge, playerStats, multiplayer, newAchievements,
  onRestart, onNextLevel, onChangeTopic,
}: Props) {
  const meta       = TOPIC_META[topic];
  const diffCfg    = GAME_DIFFICULTY_CONFIGS[gameDifficulty];
  const nextGD     = DIFFICULTY_PROGRESSION[gameDifficulty];
  const nextCfg    = nextGD ? GAME_DIFFICULTY_CONFIGS[nextGD] : null;
  const isNewBest  = score >= bestScore && score > 0;
  const isChampion = won && gameDifficulty === 'professional';

  // ── Multiplayer winner logic ──────────────────────────────────────────────
  if (multiplayer.enabled) {
    const [s0, s1] = multiplayer.playerScores;
    const [b0, b1] = multiplayer.playerBlocks;
    const tied     = s0 === s1;
    const winner   = tied ? null : s0 > s1 ? 0 : 1;

    return (
      <div className="result-overlay">
        <div className="result-card result-card-mp">
          <div className="result-mp-header">
            <span className="section-tag">// Match Over</span>
            <h2 className="result-title result-win">
              {tied ? '🤝 It\'s a Tie!' : `🏆 ${multiplayer.playerNames[winner!]} Wins!`}
            </h2>
            <div className="result-badges">
              <span className="result-topic-badge">{meta.icon} {meta.label}</span>
              <span className="result-diff-badge" style={{ '--dc-color': diffCfg.color } as React.CSSProperties}>
                {diffCfg.icon} {diffCfg.label}
              </span>
            </div>
          </div>

          <div className="mp-result-board">
            {([0, 1] as const).map(p => {
              const isWinner = winner === p;
              return (
                <div key={p} className={`mp-result-player ${isWinner ? 'mp-result-winner' : ''}`}>
                  {isWinner && <div className="mp-result-crown">👑</div>}
                  <div className="mp-result-name">{multiplayer.playerNames[p]}</div>
                  <div className="mp-result-score">{multiplayer.playerScores[p].toLocaleString()}</div>
                  <div className="mp-result-meta">
                    <span>{multiplayer.playerBlocks[p]} blocks</span>
                    <span>·</span>
                    <span>{multiplayer.playerMistakes[p]} mistakes</span>
                  </div>
                </div>
              );
            })}
          </div>

          {!tied && (
            <p className="result-message">
              {multiplayer.playerNames[winner!]} answered more questions correctly. Well played!
            </p>
          )}
          {tied && (
            <p className="result-message">
              Both players scored {s0.toLocaleString()} — {b0 + b1} blocks removed between you!
            </p>
          )}

          <div className="result-actions">
            <button className="btn btn-primary" onClick={() => { playSound('click'); onRestart(); }}>
              🔄 Rematch
            </button>
            <button className="btn btn-secondary" onClick={() => { playSound('click'); onChangeTopic(); }}>
              🌐 Change Topic
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Single-player result ──────────────────────────────────────────────────
  const sessionXP      = xpEarned;
  const winXP          = won ? XP_PER_WIN : 0;
  const dailyXP        = won && isDailyChallenge ? XP_DAILY_BONUS : 0;
  const totalXPGained  = sessionXP + winXP + dailyXP;
  const prevXP         = playerStats.totalXP - (won ? totalXPGained : sessionXP);
  const oldTitle       = getXPTitle(Math.max(0, prevXP));
  const newTitle       = getXPTitle(playerStats.totalXP);
  const leveledUp      = oldTitle.title !== newTitle.title;

  // Animated XP bar: starts at prevXP progress, animates to current
  const [displayXP, setDisplayXP] = useState(Math.max(0, prevXP));
  useEffect(() => {
    const t = setTimeout(() => setDisplayXP(playerStats.totalXP), 400);
    return () => clearTimeout(t);
  }, [playerStats.totalXP]);
  const barProgress  = xpProgress(displayXP);
  const barTitle     = getXPTitle(displayXP);

  // Newly unlocked achievement defs
  const newAchievementDefs = ACHIEVEMENTS.filter(a => newAchievements.includes(a.id));

  return (
    <div className="result-overlay">
      <div className="result-card">

        <div className={`result-icon-wrap ${won ? 'result-win-glow' : 'result-lose-glow'}`}>
          <span className="result-icon">
            {isChampion ? '👑' : won ? '🏆' : '💀'}
          </span>
        </div>

        <span className="section-tag">{won ? '// Level Clear' : '// Game Over'}</span>
        <h2 className={`result-title ${won ? 'result-win' : 'result-loss'}`}>
          {isChampion ? 'Champion!' : won ? 'Well Done!' : 'Try Again'}
        </h2>

        <div className="result-badges">
          <span className="result-topic-badge">{meta.icon} {meta.label}</span>
          <span className="result-diff-badge" style={{ '--dc-color': diffCfg.color } as React.CSSProperties}>
            {diffCfg.icon} {diffCfg.label}
          </span>
          {isDailyChallenge && <span className="result-daily-badge">📅 Daily</span>}
        </div>

        {isNewBest && won && <div className="new-best-badge">🌟 New Best Score!</div>}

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

        {totalXPGained > 0 && (
          <div className="xp-gained-wrap">
            <div className="xp-gained-title">// XP Earned</div>
            <div className="xp-gained-rows">
              {sessionXP > 0 && (
                <div className="xp-gained-row">
                  <span>Correct answers</span>
                  <span className="xp-amount">+{sessionXP} XP</span>
                </div>
              )}
              {winXP > 0 && (
                <div className="xp-gained-row">
                  <span>Level clear bonus</span>
                  <span className="xp-amount">+{winXP} XP</span>
                </div>
              )}
              {dailyXP > 0 && (
                <div className="xp-gained-row xp-daily-row">
                  <span>📅 Daily challenge bonus</span>
                  <span className="xp-amount">+{dailyXP} XP</span>
                </div>
              )}
              <div className="xp-gained-row xp-total-row">
                <span>Total</span>
                <span className="xp-amount xp-total">{playerStats.totalXP.toLocaleString()} XP</span>
              </div>
            </div>

            {/* Animated XP progress bar */}
            <div className="result-xp-bar-wrap">
              <div className="result-xp-bar-labels">
                <span style={{ color: barTitle.color }}>{barTitle.icon} {barTitle.title}</span>
                <span className="result-xp-bar-count">{displayXP.toLocaleString()} XP</span>
              </div>
              <div className="result-xp-bar-track">
                <div
                  className="result-xp-bar-fill"
                  style={{
                    width: `${barProgress * 100}%`,
                    background: barTitle.color,
                    transition: 'width 1.4s cubic-bezier(0.4,0,0.2,1)',
                  }}
                />
              </div>
              <div className="result-xp-pips">
                {XP_TITLES.map(t => (
                  <span
                    key={t.title}
                    className={`xp-pip ${displayXP >= t.minXP ? 'xp-pip-done' : ''}`}
                    style={{ '--pip-color': t.color } as React.CSSProperties}
                    title={`${t.icon} ${t.title} — ${t.minXP} XP`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* New achievements unlocked this session */}
        {newAchievementDefs.length > 0 && (
          <div className="result-achievements">
            <div className="result-ach-title">// Achievements Unlocked</div>
            {newAchievementDefs.map(a => (
              <div key={a.id} className="result-ach-item">
                <span className="result-ach-icon">{a.icon}</span>
                <div>
                  <div className="result-ach-name">{a.title}</div>
                  <div className="result-ach-desc">{a.description}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {leveledUp && (
          <div className="title-unlock-banner" style={{ '--title-color': newTitle.color } as React.CSSProperties}>
            <span className="title-unlock-icon">{newTitle.icon}</span>
            <div>
              <div className="title-unlock-label">// New Title Unlocked</div>
              <div className="title-unlock-name">{newTitle.title}</div>
            </div>
          </div>
        )}

        {playerStats.streak > 0 && (
          <div className="streak-result-row">🔥 {playerStats.streak}-day streak — keep it going!</div>
        )}

        <p className="result-message">
          {won ? PROGRESSION_MESSAGES[gameDifficulty] : 'The tower stood firm. Study up and try again!'}
        </p>

        {won && nextCfg && (
          <div className="next-level-banner" style={{ '--dc-color': nextCfg.color } as React.CSSProperties}>
            <div className="next-level-label">// Next Challenge</div>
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

        {isChampion && (
          <div className="champion-banner">
            <p>🏆 You've conquered all four difficulty levels!</p>
            <p>Share your achievement and challenge a friend.</p>
          </div>
        )}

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
