import React, { useState } from 'react';

export default function Home({ onSignIn }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSignIn(name.trim());
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '2.5rem', color: 'var(--color-primary)' }}>Welcome to FocusFlow</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Your ambient study hub. Enter your name drop into the zone.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            className="glass-input"
            placeholder="What's your name?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />
          <button type="submit" className="btn-primary animate-float" style={{ fontSize: '1.2rem', padding: '16px' }}>
            Enter Study Hub
          </button>
        </form>
      </div>
    </div>
  );
}
