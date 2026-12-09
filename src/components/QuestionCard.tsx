import React from 'react';
import type { Question } from '../types';
import './QuestionCard.css';

interface Props {
    question: Question;
    onClick: () => void;
}

const QuestionCard: React.FC<Props> = ({ question, onClick }) => {
    return (
        <div
            className={`question-card glass-panel ${question.isAnswered ? 'answered' : ''}`}
            onClick={!question.isAnswered ? onClick : undefined}
        >
            {!question.isAnswered ? (
                <span className="value">${question.value}</span>
            ) : (
                <span className="empty"></span>
            )}
        </div>
    );
};

export default QuestionCard;
