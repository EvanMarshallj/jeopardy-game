import React from 'react';
import type { Player } from '../types';
import { playClick, playScoreChange } from '../utils/audioUtils';
import './Scoreboard.css';

interface Props {
    players: Player[];
    phase: string;
    onScoreChange: (playerId: string, delta: number) => void;
    onNameChange: (playerId: string, newName: string) => void;
    onSelectWinner: (playerId: string) => void;
}

const Scoreboard: React.FC<Props> = ({ players, phase, onScoreChange, onNameChange, onSelectWinner }) => {
    const showTrophy = phase === 'final-answer';

    return (
        <div className="scoreboard-container">
            {players.map((p) => (
                <div
                    key={p.id}
                    className="player-score glass-panel"
                >
                    <input
                        className="player-name-input"
                        value={p.name}
                        onChange={(e) => onNameChange(p.id, e.target.value)}
                        spellCheck="false"
                    />
                    <div className={`player-points ${p.score < 0 ? 'negative' : ''}`}>
                        ${p.score}
                    </div>
                    <div className="score-actions">
                        <button className="score-btn minus" onClick={() => { playScoreChange(false); onScoreChange(p.id, -100); }}>-100</button>
                        {showTrophy && (
                            <button className="score-btn crown" onClick={() => { playClick(); onSelectWinner(p.id); }} title="Crown Winner!">🏆</button>
                        )}
                        <button className="score-btn plus" onClick={() => { playScoreChange(true); onScoreChange(p.id, 100); }}>+100</button>
                    </div>

                </div>
            ))}
        </div>
    );
};

export default Scoreboard;
