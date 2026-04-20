import type { Difficulty, Topic, MultiplayerState, AnsweredQuestion, PowerUpState } from '../types';
import { TOPIC_META, POWERUP_UNLOCKS } from '../data/levels';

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
  multiplayer: MultiplayerState;
  blockHistory: AnsweredQuestion[];
  powerUps: PowerUpState;
  totalXP: number;
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: '🟢 Easy',
  medium: '🟡 Medium',
  hard: '🔴 Hard',
};

export default function HUD({
  topic, score, bestScore, mistakes, maxMistakes,
  blocksRemoved, blocksToWin, difficulty, muted, onToggleMute,
  multiplayer, blockHistory, powerUps, totalXP,
}: Props) {
  const meta     = TOPIC_META[topic];
  const hearts   = Array.from({ length: maxMistakes }, (_, i) => i < maxMistakes - mistakes);
  const progress = Math.min((blocksRemoved / blocksToWin) * 100, 100);

  return (
    <aside className="hud">
      {/* Topic + mute */}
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

      {/* ── Multiplayer scoreboard ── */}
      {multiplayer.enabled ? (
        <div className="hud-mp-board">
          {([0, 1] as const).map(p => {
            const isActive = multiplayer.currentPlayer === p;
            return (
              <div key={p} className={`hud-mp-player ${isActive ? 'hud-mp-active' : ''}`}>
                <div className="hud-mp-name">
                  {isActive && <span className="hud-mp-turn-dot" />}
                  {multiplayer.playerNames[p]}
                </div>
                <div className="hud-mp-score">{multiplayer.playerScores[p].toLocaleString()}</div>
                <div className="hud-mp-meta">
                  <span>{multiplayer.playerBlocks[p]} blocks</span>
                  <span>·</span>
                  <span>
                    {Array.from({ length: maxMistakes }, (_, i) =>
                      i < maxMistakes - multiplayer.playerMistakes[p] ? '❤️' : '🖤'
                    ).join('')}
                  </span>
                </div>
              </div>
            );
          })}
          <div className="hud-mp-turn-label">
            {multiplayer.playerNames[multiplayer.currentPlayer]}'s turn
          </div>
        </div>
      ) : (
        <>
          <div className="hud-block score-block">
            <span className="hud-label">// Score</span>
            <span className="hud-value score-value">{score.toLocaleString()}</span>
          </div>

          {bestScore > 0 && (
            <div className="hud-block">
              <span className="hud-label">// Best</span>
              <span className="hud-value hud-best">🏆 {bestScore.toLocaleString()}</span>
            </div>
          )}

          <div className="hud-block">
            <span className="hud-label">// Lives</span>
            <div className="hearts">
              {hearts.map((alive, i) => (
                <span key={i} className={`heart ${alive ? 'heart-alive' : 'heart-lost'}`}>
                  {alive ? '❤️' : '🖤'}
                </span>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Progress */}
      <div className="hud-block">
        <span className="hud-label">// Progress — {blocksRemoved}/{blocksToWin}</span>
        <div className="progress-bar-wrap">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="hud-block">
        <span className="hud-label">// Q.Difficulty</span>
        <span className={`difficulty-badge diff-${difficulty}`}>
          {DIFFICULTY_LABEL[difficulty]}
        </span>
      </div>

      {/* ── Power-up status ── */}
      {(totalXP >= POWERUP_UNLOCKS.extraLife) && (
        <div className="hud-block hud-powerups">
          <span className="hud-label">// Power-ups</span>
          <div className="hud-pu-row">
            <span className={`hud-pu ${powerUps.extraLife ? 'hud-pu-ready' : 'hud-pu-spent'}`} title="Extra Life">
              ❤️
            </span>
            {totalXP >= POWERUP_UNLOCKS.fiftyFifty && (
              <span className={`hud-pu ${powerUps.fiftyFifty ? 'hud-pu-ready' : 'hud-pu-spent'}`} title="50/50">
                ✂️
              </span>
            )}
            {totalXP >= POWERUP_UNLOCKS.freezeTimer && (
              <span className={`hud-pu ${powerUps.freezeTimer ? 'hud-pu-ready' : 'hud-pu-spent'}`} title="Freeze Timer">
                ❄️
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Block history ── */}
      {blockHistory.length > 0 && (
        <div className="hud-block hud-history">
          <span className="hud-label">// Last Answers</span>
          <div className="hud-history-list">
            {blockHistory.map((item, i) => (
              <div key={item.id + '-' + i} className={`hud-history-item ${item.correct ? 'hud-hist-correct' : 'hud-hist-wrong'}`}>
                <span className="hud-hist-icon">{item.correct ? '✓' : '✗'}</span>
                <span className="hud-hist-q">{item.question.length > 38 ? item.question.slice(0, 38) + '…' : item.question}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="hud-how-to">
        <p>Click a block · answer the question · remove it from the tower.</p>
      </div>
    </aside>
  );
}
