import React from 'react';
import type { Player } from '../types';
import { playClick } from '../utils/audioUtils';
import './StartScreen.css';

interface Props {
    title: string;
    players: Player[];
    onNameChange: (playerId: string, newName: string) => void;
    onPlayerCountChange: (count: number) => void;
    onStartGame: () => void;
}

const StartScreen: React.FC<Props> = ({ title, players, onNameChange, onPlayerCountChange, onStartGame }) => {
    return (
        <div className="start-screen glass-panel">
            <h1 className="start-title">{title}</h1>
            <p className="start-subtitle">Enter Player Names or Team Names</p>

            <div className="player-count-control" aria-label="Player count">
                <button
                    type="button"
                    className="player-count-btn"
                    onClick={() => onPlayerCountChange(players.length - 1)}
                    disabled={players.length <= 1}
                    aria-label="Remove one player"
                >-</button>
                <span>{players.length} Player{players.length === 1 ? '' : 's'}</span>
                <button
                    type="button"
                    className="player-count-btn"
                    onClick={() => onPlayerCountChange(players.length + 1)}
                    disabled={players.length >= 18}
                    aria-label="Add one player"
                >+</button>
            </div>

            <div className="players-config">
                {players.map(p => (
                    <div key={p.id} className="player-input-group">
                        <input
                            className="player-name-input large-input"
                            value={p.name}
                            onChange={(e) => onNameChange(p.id, e.target.value)}
                            onFocus={(e) => {
                                if (e.target.value.startsWith('Player ')) {
                                    onNameChange(p.id, '');
                                }
                            }}
                            onBlur={(e) => {
                                if (e.target.value.trim() === '') {
                                    onNameChange(p.id, `Player ${p.id.replace('p', '')}`);
                                }
                            }}
                            placeholder="Player Name"
                            spellCheck="false"
                        />
                    </div>
                ))}
            </div>

            <button className="btn btn-reveal start-game-btn" onClick={() => { playClick(); onStartGame(); }}>
                START GAME
            </button>
        </div>
    );
};

export default StartScreen;
