import React from 'react';
import type { Category, Question } from '../types';
import CategoryHeader from './CategoryHeader';
import QuestionCard from './QuestionCard';
import { playClick } from '../utils/audioUtils';
import './JeopardyBoard.css';

interface Props {
    categories: Category[];
    onQuestionClick: (question: Question) => void;
}

const JeopardyBoard: React.FC<Props> = ({ categories, onQuestionClick }) => {
    return (
        <div className="jeopardy-board glass-panel">
            {categories.map((category, index) => (
                <div
                    key={category.id}
                    className="board-column"
                    style={{ '--col-index': index } as React.CSSProperties}
                >
                    <CategoryHeader name={category.name} />
                    {category.questions.map((question) => (
                        <QuestionCard
                            key={question.id}
                            question={question}
                            onClick={() => {
                                playClick();
                                onQuestionClick(question);
                            }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};

export default JeopardyBoard;
