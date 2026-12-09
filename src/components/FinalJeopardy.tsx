import React, { useEffect } from 'react';
import { playClick, playTicking, stopTicking } from '../utils/audioUtils';
import './FinalJeopardy.css';

interface Props {
    phase: 'final-betting' | 'final-question' | 'final-answer';
    onRevealQuestion: () => void;
    onRevealAnswer: () => void;
}

const finalJeopardyData = {
    category: "Do you know Syla Hey-er?",
    clue: "Cyla had a TV wall in her childhood bedroom. What did she have playing on all the TVs?",
    answer: "MTV & Much Music",
    funFact: "Cyla's childhood TV wall made MTV and Much Music a constant part of the view."
};

const FinalJeopardy: React.FC<Props> = ({ phase, onRevealQuestion, onRevealAnswer }) => {
    const showAnswer = phase === 'final-answer';

    useEffect(() => {
        if (phase === 'final-question') {
            playTicking();
        } else {
            stopTicking();
        }
        return () => stopTicking();
    }, [phase]);

    if (phase === 'final-betting') {
        return (
            <div className="final-jeopardy-screen glass-panel">
                <h2>FINAL JEOPARDY</h2>
                <div className="category-reveal">
                    <h3>{finalJeopardyData.category}</h3>
                </div>
                <p className="instructions">
                    Text your wagers to your host. Once all bets are in, click below to reveal the final clue.
                </p>
                <button className="btn btn-reveal-final" onClick={() => { playClick(); onRevealQuestion(); }}>All Bets Are In - Reveal Clue</button>
            </div>
        );
    }

    return (
        <div className="final-jeopardy-screen glass-panel">
            <h2>FINAL JEOPARDY</h2>
            <div className="clue-container">
                <p className="clue-text">{finalJeopardyData.clue}</p>
            </div>

            {showAnswer && (
                <div className="answer-container">
                    <p className="answer-text">{finalJeopardyData.answer}</p>
                    <p className="fun-fact"><strong>Fun Fact:</strong> {finalJeopardyData.funFact}</p>
                </div>
            )}

            <div className="modal-actions">
                {!showAnswer && (
                    <button className="btn btn-reveal" onClick={() => { playClick(); stopTicking(); onRevealAnswer(); }}>Reveal Final Answer</button>
                )}
            </div>
        </div>
    );
};

export default FinalJeopardy;
