import React, { useState, useEffect } from 'react';
import type { Question } from '../types';
import { playClick, playDailyDouble } from '../utils/audioUtils';
import './ActiveQuestionModal.css';

interface Props {
    question: Question;
    onClose: () => void;
}

const ActiveQuestionModal: React.FC<Props> = ({ question, onClose }) => {
    const [showAnswer, setShowAnswer] = useState(false);

    useEffect(() => {
        if (question.isDailyDouble) {
            playDailyDouble();
        }
    }, [question.id, question.isDailyDouble]);

    return (
        <div className="modal-overlay">
            <div className={`active-question-modal glass-panel ${question.isDailyDouble ? 'daily-double-modal' : ''}`}>
                <h2 className={`modal-title ${question.isDailyDouble ? 'daily-double-title' : ''}`}>
                    {question.isDailyDouble ? `DAILY DOUBLE! (Worth $${question.value * 2})` : `For $${question.value}`}
                </h2>
                <div className="clue-container">
                    {(question.questionType === 'image' || question.type === 'image') ? (
                        <img
                            className="question-image"
                            src={question.imageUrl || question.imagePath || question.image}
                            alt="Question image"
                        />
                    ) : (
                        <p className="clue-text">{question.clue}</p>
                    )}
                    {question.acceptedRange && !showAnswer && (
                        <p className="clue-hint">(Pre-1900 item! You have a 50-year leniency period. Please format your guess as a 50-year range, e.g., "1501-1550")</p>
                    )}
                </div>

                {showAnswer && (
                    <div className="answer-container">
                        <p className="answer-text">{question.answer}</p>
                        {question.acceptedRange && (
                            <p className="accepted-range">Accepted Range: {question.acceptedRange}</p>
                        )}
                        {question.funFact && <p className="fun-fact"><strong>Fun Fact:</strong> {question.funFact}</p>}
                    </div>
                )}

                <div className="modal-actions">
                    {!showAnswer ? (
                        <button className="btn btn-reveal" onClick={() => { playClick(); setShowAnswer(true); }}>Reveal Answer</button>
                    ) : (
                        <button className="btn btn-close" onClick={() => { playClick(); onClose(); }}>Close & Mark Answered</button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ActiveQuestionModal;
