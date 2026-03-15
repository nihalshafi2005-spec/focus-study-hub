import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function TaskList() {
  const [tasks, setTasks] = useLocalStorage('focusflow_tasks', []);
  const [newTask, setNewTask] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask.trim(), completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="scroll-area" style={{ flex: 1 }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>📝</span> My Focus
        </h3>
        
        <form onSubmit={addTask} style={{ marginBottom: '1.5rem', display: 'flex', gap: '8px' }}>
          <input 
            type="text" 
            className="glass-input" 
            placeholder="Add a task..." 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ padding: '8px 16px' }}>+</button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {tasks.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem 0' }}>
              No tasks yet. Ready to start?
            </div>
          ) : (
            tasks.map(task => (
              <div 
                key={task.id} 
                className="glass-panel animate-fade-in" 
                style={{ 
                  padding: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  background: task.completed ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.4)',
                  border: task.completed ? 'none' : '1px solid var(--glass-border)'
                }}
              >
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleTask(task.id)}
                  style={{ cursor: 'pointer', width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                />
                <span style={{ 
                  flex: 1, 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? 'var(--color-text-muted)' : 'inherit',
                  fontSize: '0.95rem'
                }}>
                  {task.text}
                </span>
                <button 
                  onClick={() => deleteTask(task.id)} 
                  style={{ color: '#ef4444', fontSize: '1.2rem', padding: '0 4px', background: 'transparent' }}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
