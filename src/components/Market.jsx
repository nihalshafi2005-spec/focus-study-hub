import React from 'react';

const THEME_OPTIONS = [
  { id: 'default', name: 'Fresh Vibes', icon: '🌿', cost: 0, 
    colors: { top: '#e0f2fe', bottom: '#f0fdf4', primary: '#0ea5e9', accent: '#10b981' } 
  },
  { id: 'dark', name: 'Dark Slate', icon: '🌙', cost: 100, 
    colors: { top: '#0f172a', bottom: '#1e293b', primary: '#38bdf8', accent: '#2dd4bf' } 
  },
  { id: 'winter', name: 'Frosty Winter', icon: '❄️', cost: 200, 
    colors: { top: '#f0f9ff', bottom: '#e0f2fe', primary: '#3b82f6', accent: '#60a5fa' } 
  },
  { id: 'christmas', name: 'Christmas Joy', icon: '🎄', cost: 300, 
    colors: { top: '#fef2f2', bottom: '#f0fdf4', primary: '#ef4444', accent: '#22c55e' } 
  }
];

export default function Market({ points, setPoints, activeTheme, setActiveTheme, unlocks, setUnlocks }) {
  const handlePurchase = (theme) => {
    if (unlocks.includes(theme.id)) {
      setActiveTheme(theme.id);
      applyTheme(theme.colors);
      return;
    }

    if (points >= theme.cost) {
      setPoints(points - theme.cost);
      setUnlocks([...unlocks, theme.id]);
      setActiveTheme(theme.id);
      applyTheme(theme.colors);
      alert(`🎉 Successfully unlocked ${theme.name}!`);
    } else {
      alert(`Oops! You need ${theme.cost - points} more points to unlock this.`);
    }
  };

  const applyTheme = (colors) => {
    const root = document.documentElement;
    root.style.setProperty('--color-bg-top', colors.top);
    root.style.setProperty('--color-bg-bottom', colors.bottom);
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-accent', colors.accent);
    
    if (colors.top === '#0f172a') { // Dark mode special
        root.style.setProperty('--color-text-main', '#f8fafc');
        root.style.setProperty('--glass-bg', 'rgba(15, 23, 42, 0.7)');
    } else {
        root.style.setProperty('--color-text-main', '#0f172a');
        root.style.setProperty('--glass-bg', 'rgba(255, 255, 255, 0.6)');
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
      <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>🛒</span> Focus Market
      </h3>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Spend points earned from focus sessions to unlock new themes.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
        {THEME_OPTIONS.map(theme => {
          const isUnlocked = unlocks.includes(theme.id);
          const isActive = activeTheme === theme.id;
          
          return (
            <div 
              key={theme.id} 
              className="glass-panel" 
              style={{ 
                padding: '1.5rem', 
                textAlign: 'center', 
                transition: 'all 0.3s',
                border: isActive ? '2px solid var(--color-primary)' : '1px solid var(--glass-border)',
                cursor: 'pointer'
              }}
              onClick={() => handlePurchase(theme)}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{theme.icon}</div>
              <div style={{ fontWeight: '700' }}>{theme.name}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-accent)', marginBottom: '10px' }}>
                {isUnlocked ? 'Unlocked' : `${theme.cost} pts`}
              </div>
              <button 
                className={isActive ? 'btn-primary' : (isUnlocked ? 'glass-panel' : (points >= theme.cost ? 'btn-accent' : 'glass-panel'))}
                style={{ width: '100%', padding: '8px', fontSize: '0.8rem' }}
                disabled={isActive}
              >
                {isActive ? 'Active' : (isUnlocked ? 'Apply' : 'Unlock')}
              </button>
            </div>
          );
        })}git
      </div>
    </div>
  );
}
