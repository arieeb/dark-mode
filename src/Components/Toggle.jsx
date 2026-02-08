import React from 'react';
import './Toggle.css';

const Toggle = ({ darkMode, setDarkMode }) => {
  return (
    <div className="toggle-card">
      {/* top icons */}
      <div className="toggle-icons">
        <div className={`icon ${!darkMode ? 'active' : 'inactive'}`}>☀️</div>
        <div className={`icon ${darkMode ? 'active' : 'inactive'}`}>🌙</div>
      </div>

      {/* main pill */}
      <div
        className="toggle-pill"
        onClick={() => setDarkMode(!darkMode)}
        style={{ cursor: 'pointer' }}
      >
        <div
          className="pill-knob"
          style={{
            left: darkMode ? 'calc(100% - 54px)' : '6px',
            transition: 'all 0.3s ease',
          }}
        >
          🌙
        </div>
        <span className="pill-text">
          {darkMode ? 'Dark Mode' : 'Light Mode'}
        </span>
      </div>

      {/* status */}
      <p className="status-text">
        {darkMode ? '🌙 Dark mode is ON' : '☀️ Light mode is ON'}
      </p>
    </div>
  );
};

export default Toggle;
