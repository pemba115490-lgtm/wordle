import { useState, useEffect } from 'react';
import Board from './component/board';
import Keyboard from './component/keyboard';
import { useWordle, MAX_TURNS } from './hooks/usewordle';
import { getRandomWord } from './data/words';
import './App.css';

export default function App() {
 
  const [answer, setAnswer] = useState(() => getRandomWord());

  // Ask our custom hook for everything we need to run the game.
  const { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup } =
    useWordle(answer);

  // The game is over if the player guessed correctly OR ran out of turns.
  const isGameOver = isCorrect || turn >= MAX_TURNS;

 
  useEffect(() => {
    // If the game is over, we stop accepting keyboard input.
    if (isGameOver) return;

    const onKeyDown = (event) => handleKeyup(event.key);

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyup, isGameOver]);

  // Start a fresh game: pick a new word and reload so all state resets cleanly.
  // (Reloading is the simplest possible reset — perfect for a tutorial.)
  const handlePlayAgain = () => {
    setAnswer(getRandomWord());
    window.location.reload();
  };

  return (
    <div className="app">
      <h1>React Wordle</h1>
      <p className="subtitle">Guess the 5-letter word in 6 tries.</p>

      {/* The 6x5 grid of tiles. */}
      <Board guesses={guesses} currentGuess={currentGuess} turn={turn} />

      {/* When the game ends, show the result and a way to play again. */}
      {isGameOver && (
        <div className="message">
          {isCorrect ? (
            <p className="win">🎉 You got it! The word was "{answer}".</p>
          ) : (
            <p className="lose">😢 Out of tries! The word was "{answer}".</p>
          )}
          <button className="play-again" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      )}

      {/* The clickable on-screen keyboard. It shares the same input handler. */}
      <Keyboard usedKeys={usedKeys} onKeyPress={handleKeyup} />
    </div>
  );
} 