import React, { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function Timer() {
  const [points, setPoints] = useLocalStorage('focusflow_points', 100);
  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60); 
  const [isActive, setIsActive] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(15);

  const getInitialTime = useCallback((targetMode) => {
    if (targetMode === 'pomodoro') return 25 * 60;
    if (targetMode === 'custom') return customMinutes * 60;
    return 0; // stopwatch
  }, [customMinutes]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleComplete = useCallback(() => {
    setIsActive(false);
    let earnedPoints = 0;
    if (mode === 'pomodoro') earnedPoints = 50;
    else if (mode === 'custom') earnedPoints = Math.floor((customMinutes / 5) * 10);
    
    if (earnedPoints > 0) {
      setPoints(points + earnedPoints);
      alert(`Session complete! You earned ${earnedPoints} points.`);
    }
  }, [mode, customMinutes, points, setPoints]);

  // Anti-Distraction Logic: Reset on tab switch or blur
  useEffect(() => {
    const handleDistraction = () => {
      if (document.hidden && isActive) {
        setIsActive(false);
        const resetTime = getInitialTime(mode);
        setTimeLeft(resetTime);
        alert("Focus Interrupted! The timer has been reset. Stay in the zone!");
      }
    };

    document.addEventListener("visibilitychange", handleDistraction);
    window.addEventListener("blur", handleDistraction);
    return () => {
      document.removeEventListener("visibilitychange", handleDistraction);
      window.removeEventListener("blur", handleDistraction);
    };
  }, [isActive, mode, getInitialTime]);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        if (mode === 'stopwatch') {
          setTimeLeft(prev => prev + 1);
        } else {
          setTimeLeft(prev => {
            if (prev <= 1) {
              clearInterval(interval);
              handleComplete();
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, mode, handleComplete]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(getInitialTime(mode));
  };

  const changeMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(getInitialTime(newMode));
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '350px' }}>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className={mode === 'pomodoro' ? 'btn-primary' : 'glass-panel'} style={{ padding: '8px 12px', fontSize: '0.85rem' }} onClick={() => changeMode('pomodoro')}>Pomodoro</button>
        <button className={mode === 'custom' ? 'btn-primary' : 'glass-panel'} style={{ padding: '8px 12px', fontSize: '0.85rem' }} onClick={() => changeMode('custom')}>Custom</button>
        <button className={mode === 'stopwatch' ? 'btn-primary' : 'glass-panel'} style={{ padding: '8px 12px', fontSize: '0.85rem' }} onClick={() => changeMode('stopwatch')}>Stopwatch</button>
      </div>

      {mode === 'custom' && !isActive && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <input 
            type="number" 
            className="glass-input"
            style={{ width: '80px', padding: '8px' }}
            value={customMinutes}
            onChange={(e) => {
              const val = Math.max(1, parseInt(e.target.value) || 1);
              setCustomMinutes(val);
              setTimeLeft(val * 60);
            }}
          />
          <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>min</span>
        </div>
      )}

      <div style={{ 
        fontSize: '4.5rem', 
        fontWeight: '700', 
        color: 'var(--color-primary)', 
        margin: '1.5rem 0',
        fontFamily: 'monospace'
      }}>
        {formatTime(timeLeft)}
      </div>

      <div style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'center' }}>
        <button className={isActive ? 'glass-panel' : 'btn-primary'} style={{ padding: '12px 32px', minWidth: '120px' }} onClick={toggleTimer}>
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button className="glass-panel" style={{ padding: '12px 24px' }} onClick={resetTimer}>
          Reset
        </button>
      </div>
      
      <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
        ⚠️ Timer will reset if you switch tabs OR leave the page!
      </p>
    </div>
  );
}
