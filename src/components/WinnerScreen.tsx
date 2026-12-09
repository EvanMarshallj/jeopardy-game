import React, { useEffect } from 'react';
import type { Player } from '../types';
import confetti from 'canvas-confetti';
import { playWinner } from '../utils/audioUtils';
import './WinnerScreen.css';

interface Props {
    player?: Player;
}

const WinnerScreen: React.FC<Props> = ({ player }) => {
    useEffect(() => {
        if (player) {
            playWinner();
            // Fire confetti
            const duration = 3000;
            const end = Date.now() + duration;

            const frame = () => {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#FFCC00', '#060CE9', '#FFFFFF'],
                    zIndex: 9999
                });
                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#FFCC00', '#060CE9', '#FFFFFF'],
                    zIndex: 9999
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            };
            frame();
        }
    }, [player]);

    if (!player) return null;

    return (
        <div className="winner-screen glass-panel">
            <div className="trophy">🏆</div>
            <h2 className="congrats-text">CONGRATULATIONS</h2>
            <h1 className="winner-name">{player.name}!</h1>
            <div className="winner-score">Final Score: ${player.score}</div>
        </div>
    );
};

export default WinnerScreen;
