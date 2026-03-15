import React, { useState, useRef } from 'react';
import TaskList from '../components/TaskList';
import Timer from '../components/Timer';
import AmbientEngine from '../components/AmbientEngine';
import Market from '../components/Market';

export default function Dashboard({ 
  username, onSignOut, points, setPoints, activeTheme, setActiveTheme, unlocks, setUnlocks 
}) {
  const [isSessionStarted, setIsSessionStarted] = useState(false);
  const [view, setView] = useState('focus'); 
  const engineRef = useRef();

  const handleStartSession = () => {
    setIsSessionStarted(true);
    // CRITICAL: Call the unlock method DIRECTLY in this click handler
    if (engineRef.current) {
      engineRef.current.unlockAudio();
    }
  };

  const handleLogout = () => {
    if (engineRef.current && engineRef.current.stopAudio) {
      engineRef.current.stopAudio();
    }
    setIsSessionStarted(false);
    setView('focus');
    onSignOut();
  };

  const LogoutIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  );

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Enhanced Dashboard Header */}
      <div className="glass-panel" style={{ padding: '1.2rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ 
              width: '45px', 
              height: '45px', 
              background: 'linear-gradient(135deg, var(--color-primary), #6366f1)', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'white', 
              fontWeight: 'bold', 
              fontSize: '1.4rem',
              boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
            }}>
              {username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '-0.02em' }}>{username}</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: '500' }}>Your focus sanctuary</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
                onClick={() => setView(view === 'focus' ? 'market' : 'focus')}
                className="btn-accent" 
                style={{ height: '42px', padding: '0 20px', fontSize: '0.9rem', borderRadius: '12px', fontWeight: '600' }}
            >
              {view === 'focus' ? '🛒 Market' : '🍃 Focus'}
            </button>

            {!isSessionStarted && view === 'focus' && (
                <button 
                    onClick={handleStartSession} 
                    className="btn-primary" 
                    style={{ 
                        height: '42px', 
                        padding: '0 24px', 
                        fontSize: '0.9rem', 
                        borderRadius: '12px', 
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)'
                    }}
                >
                    ⚡ Start Session
                </button>
            )}

            <button 
              onClick={handleLogout} 
              className="glass-panel"
              style={{ 
                height: '42px',
                padding: '0 18px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                color: '#ef4444',
                borderColor: 'rgba(239, 68, 68, 0.2)',
                background: 'rgba(239, 68, 68, 0.05)',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onMouseOver={(e) => { 
                e.currentTarget.style.background = '#ef4444'; 
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.3)';
              }}
              onMouseOut={(e) => { 
                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)'; 
                e.currentTarget.style.color = '#ef4444';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <LogoutIcon /> Log Out
            </button>
          </div>
      </div>
      
      {view === 'focus' ? (
        <div className="dashboard-grid">
          <Timer />
          <TaskList />
          <AmbientEngine ref={engineRef} isUnlocked={isSessionStarted} showControls={true} />
        </div>
      ) : (
        <div>
          <Market 
            points={points} 
            setPoints={setPoints} 
            activeTheme={activeTheme} 
            setActiveTheme={setActiveTheme} 
            unlocks={unlocks} 
            setUnlocks={setUnlocks} 
          />
          <AmbientEngine ref={engineRef} isUnlocked={isSessionStarted} showControls={false} />
        </div>
      )}

      {view === 'focus' && (
        <footer style={{ textAlign: 'center', opacity: 0.5, fontSize: '0.8rem', padding: '1rem', fontStyle: 'italic' }}>
          "Focus on Being Productive, Not Busy."
        </footer>
      )}
    </div>
  );
}
