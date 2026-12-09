export interface Question {
    id: string;
    value: number;
    clue?: string;
    answer: string;
    questionType?: 'text' | 'image';
    type?: 'text' | 'image';
    imageUrl?: string;
    imagePath?: string;
    image?: string;
    acceptedRange?: string;
    funFact?: string;
    isAnswered?: boolean;
    isDailyDouble?: boolean;
}

export interface Category {
    id: string;
    name: string;
    questions: Question[];
}

export interface Player {
    id: string;
    name: string;
    score: number;
}

export interface GameState {
    title?: string;
    categories: Category[];
    players: Player[];
    activePlayerId: string | null;
    activeQuestion: Question | null;
    phase?: 'start-screen' | 'board' | 'final-betting' | 'final-question' | 'final-answer' | 'winner-reveal';
    winnerId?: string | null;
}
