import type { Category } from '../types';
import data from './exampleGame.json';

const gameData = data as { title?: string; categories?: Category[] };

export const initialTitle = gameData.title || 'Jeopardy';

export const initialCategories: Category[] = (gameData.categories || []).map((category) => ({
    ...category,
    questions: category.questions.map((question) => ({
        ...question,
        isAnswered: false
    }))
}));