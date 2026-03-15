import React, { useState, useEffect } from 'react';
import './index.css';
import { useLocalStorage } from './hooks/useLocalStorage';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

function App() {
  const [username, setUsername] = useLocalStorage('focusflow_username', '');
  
  // INITIAL POINTS FIX: Ensure 100 points for new logins
  const [points, setPoints] = useLocalStorage('focusflow_points', 100);
  const [activeTheme, setActiveTheme] = useLocalStorage('focusflow_theme', 'default');
  const [unlocks, setUnlocks] = useLocalStorage('focusflow_unlocks', ['default']);
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`app-container theme-${activeTheme}`}>
      <header className="animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.2em' }}>🍃</span> FocusFlow
        </h1>
        {username && (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="glass-panel" style={{ padding: '10px 20px', borderRadius: '100px', fontWeight: '600' }}>
              Points: <span style={{ color: 'var(--color-accent)' }}>{points}</span>
            </div>
          </div>
        )}
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {!username ? (
          <Home onSignIn={(name) => setUsername(name)} />
        ) : (
          <Dashboard 
            username={username} 
            onSignOut={() => setUsername('')} 
            points={points}
            setPoints={setPoints}
            activeTheme={activeTheme}
            setActiveTheme={setActiveTheme}
            unlocks={unlocks}
            setUnlocks={setUnlocks}
          />
        )}
      </main>
    </div>
  );
}

export default App;
