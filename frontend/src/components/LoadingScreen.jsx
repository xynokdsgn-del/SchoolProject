import { useEffect, useRef, useState } from 'react';

export default function LoadingScreen() {
  const areaRef = useRef(null);
  const squareRef = useRef(null);
  const animationRef = useRef(0);
  const velocityRef = useRef({ x: 1.8, y: 1.5 });
  const positionRef = useRef({ x: 24, y: 24 });
  const audioContextRef = useRef(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const area = areaRef.current;
    const square = squareRef.current;

    if (!area || !square) {
      return undefined;
    }

    function tick() {
      const maxX = area.clientWidth - square.clientWidth;
      const maxY = area.clientHeight - square.clientHeight;
      let { x, y } = positionRef.current;
      let { x: vx, y: vy } = velocityRef.current;

      x += vx;
      y += vy;

      if (x <= 0 || x >= maxX) {
        vx *= -1;
        x = Math.max(0, Math.min(maxX, x));
      }

      if (y <= 0 || y >= maxY) {
        vy *= -1;
        y = Math.max(0, Math.min(maxY, y));
      }

      positionRef.current = { x, y };
      velocityRef.current = { x: vx, y: vy };
      square.style.transform = `translate(${x}px, ${y}px)`;
      animationRef.current = window.requestAnimationFrame(tick);
    }

    animationRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationRef.current);
      audioContextRef.current?.close?.();
    };
  }, []);

  function handleSquareClick() {
    setScore((value) => value + 1);
    velocityRef.current = {
      x: randomVelocity(),
      y: randomVelocity()
    };
    playClickSound(audioContextRef);
  }

  return (
    <div className="loading-overlay" role="status" aria-live="polite">
      <div className="loading-card">
        <div className="spinner" aria-hidden="true" />
        <h2>Generating your test...</h2>
        <p className="muted">
          While the questions are loading, try to click the moving square and beat your score.
        </p>
        <div className="game-meta">
          <span>Mini-game score</span>
          <strong>{score}</strong>
        </div>
        <div ref={areaRef} className="game-area">
          <button
            ref={squareRef}
            type="button"
            className="game-square"
            aria-label="Catch the moving square"
            onClick={handleSquareClick}
          />
        </div>
      </div>
    </div>
  );
}

function randomVelocity() {
  const base = 1 + Math.random() * 2.4;
  return Math.random() > 0.5 ? base : -base;
}

function playClickSound(audioContextRef) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    return;
  }

  if (!audioContextRef.current) {
    audioContextRef.current = new AudioContextClass();
  }

  const audioContext = audioContextRef.current;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = 660;
  gain.gain.value = 0.02;

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.08);
}
