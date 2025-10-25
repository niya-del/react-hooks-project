import React from 'react';
import { useTheme } from './contexte.jsx';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{
      padding: '20px',
      backgroundColor: theme === 'light' ? '#fff' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      minHeight: '100px'
    }}>
      <p>Thème actuel : {theme}</p>
      <button onClick={toggleTheme}>
        Basculer vers le thème {theme === 'light' ? 'sombre' : 'clair'}
      </button>
    </div>
  );
}

export default ThemeToggle;
