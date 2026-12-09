import React, { useState, useEffect } from 'react';
import type { GameState, Question, Player } from './types';
import { initialCategories, initialTitle } from './data/jeopardyData';
import JeopardyBoard from './components/JeopardyBoard';
import Scoreboard from './components/Scoreboard';
import ActiveQuestionModal from './components/ActiveQuestionModal';
import FinalJeopardy from './components/FinalJeopardy';
import WinnerScreen from './components/WinnerScreen';
import StartScreen from './components/StartScreen';
import './App.css';

const LOCAL_STORAGE_KEY = 'jeopardy_game_state_v1';

const MAX_PLAYERS = 18;

const initialPlayers: Player[] = Array.from({ length: MAX_PLAYERS }).map((_, i) => ({
  id: `p${i + 1}`,
  name: `Player ${i + 1}`,
  score: 0
}));

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          title: parsed.title || initialTitle,
          players: (parsed.players || []).slice(0, MAX_PLAYERS),
          phase: parsed.phase || 'start-screen',
          winnerId: parsed.winnerId || null
        };
      } catch (err) {
        console.error("Failed to load saved state", err);
      }
    }
    return {
      title: initialTitle,
      categories: initialCategories,
      players: initialPlayers,
      activePlayerId: null,
      activeQuestion: null,
      phase: 'start-screen',
      winnerId: null
    };
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const handleResetGame = () => {
    if (window.confirm("Are you sure you want to completely reset the board and scores?")) {
      setGameState({
        title: initialTitle,
        categories: initialCategories,
        players: initialPlayers,
        activePlayerId: null,
        activeQuestion: null,
        phase: 'start-screen',
        winnerId: null
      });
    }
  };

  const handleStartGame = () => {
    setGameState(prev => ({ ...prev, phase: 'board' }));
  };

  const handleFinalJeopardy = () => {
    if (window.confirm("Are you ready for Final Jeopardy? This will hide the main board.")) {
      setGameState(prev => ({ ...prev, phase: 'final-betting' }));
    }
  };

  const handleRevealFinalQuestion = () => {
    setGameState(prev => ({ ...prev, phase: 'final-question' }));
  };

  const handleRevealFinalAnswer = () => {
    setGameState(prev => ({ ...prev, phase: 'final-answer' }));
  };

  const handleSelectWinner = (playerId: string) => {
    if (window.confirm("Crown this player as the Jeopardy Champion?")) {
      setGameState(prev => ({ ...prev, phase: 'winner-reveal', winnerId: playerId }));
    }
  };

  const handleQuestionClick = (question: Question) => {
    setGameState(prev => ({
      ...prev,
      activeQuestion: question
    }));
  };

  const handleModalClose = () => {
    setGameState(prev => {
      const newCategories = prev.categories.map(cat => ({
        ...cat,
        questions: cat.questions.map(q =>
          q.id === prev.activeQuestion?.id ? { ...q, isAnswered: true } : q
        )
      }));

      return {
        ...prev,
        categories: newCategories,
        activeQuestion: null
      };
    });
  };

  const handleScoreChange = (playerId: string, delta: number) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(p =>
        p.id === playerId ? { ...p, score: p.score + delta } : p
      )
    }));
  };

  const handleNameChange = (playerId: string, newName: string) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(p =>
        p.id === playerId ? { ...p, name: newName } : p
      )
    }));
  };

  const handlePlayerCountChange = (count: number) => {
    setGameState(prev => {
      const playerCount = Math.max(1, Math.min(MAX_PLAYERS, count));
      const players = [...prev.players];

      while (players.length < playerCount) {
        const index = players.length;
        players.push({ id: `p${index + 1}`, name: `Player ${index + 1}`, score: 0 });
      }

      return { ...prev, players: players.slice(0, playerCount) };
    });
  };


  return (
    <div className="app-container">
      <header className="game-header">
        <button className="reset-btn glass-panel" onClick={handleResetGame}>Reset Game</button>
        {gameState.phase !== 'start-screen' && <h1>{gameState.title || initialTitle}</h1>}
        {gameState.phase === 'board' && (
          <button className="final-jeopardy-btn" onClick={handleFinalJeopardy}>Final Jeopardy</button>
        )}
      </header>

      <main className="game-main">
        {gameState.phase === 'start-screen' && (
          <StartScreen
            title={gameState.title || initialTitle}
            players={gameState.players}
            onNameChange={handleNameChange}
            onPlayerCountChange={handlePlayerCountChange}
            onStartGame={handleStartGame}
          />
        )}

        {gameState.phase !== 'start-screen' && !gameState.winnerId && (
          <>
            {gameState.phase === 'board' && (
              <JeopardyBoard
                categories={gameState.categories}
                onQuestionClick={handleQuestionClick}
              />
            )}

            {(gameState.phase === 'final-betting' || gameState.phase === 'final-question' || gameState.phase === 'final-answer') && (
              <FinalJeopardy
                phase={gameState.phase}
                onRevealQuestion={handleRevealFinalQuestion}
                onRevealAnswer={handleRevealFinalAnswer}
              />
            )}
          </>
        )}

        {gameState.phase === 'winner-reveal' && (
          <WinnerScreen player={gameState.players.find(p => p.id === gameState.winnerId)} />
        )}

        {gameState.phase !== 'start-screen' && (
          <Scoreboard
            players={gameState.players}
            phase={gameState.phase || 'board'}
            onScoreChange={handleScoreChange}
            onNameChange={handleNameChange}
            onSelectWinner={handleSelectWinner}
          />
        )}
      </main>

      {gameState.activeQuestion && (
        <ActiveQuestionModal
          key={gameState.activeQuestion.id}
          question={gameState.activeQuestion}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default App;
