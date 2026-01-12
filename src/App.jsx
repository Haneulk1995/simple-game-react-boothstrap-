import React, { useState, useEffect } from "react";

export default function App() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [position, setPosition] = useState({ top: 100, left: 100 });
  const [gameOver, setGameOver] = useState(false);

  // Move target randomly
  const moveTarget = () => {
    const top = Math.random() * 300;
    const left = Math.random() * 300;
    setPosition({ top, left });
  };

  // Handle click
  const hitTarget = () => {
    if (!gameOver) {
      setScore(score + 1);
      moveTarget();
    }
  };

  // Timer
  useEffect(() => {
    if (time === 0) {
      setGameOver(true);
      return;
    }
    const timer = setInterval(() => {
      setTime((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [time]);

  // Restart game
  const restartGame = () => {
    setScore(0);
    setTime(30);
    setGameOver(false);
    moveTarget();
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-3">🎯 Click the Target</h1>

      <div className="d-flex justify-content-center gap-4 mb-3">
        <h4>Score: {score}</h4>
        <h4>Time: {time}s</h4>
      </div>

      <div className="game-area position-relative mx-auto">
        {!gameOver && (
          <div
            className="target"
            style={{ top: position.top, left: position.left }}
            onClick={hitTarget}
          ></div>
        )}

        {gameOver && (
          <div className="game-over">
            <h2>Game Over</h2>
            <p>Your Score: {score}</p>
            <button className="btn btn-primary" onClick={restartGame}>
              Restart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
