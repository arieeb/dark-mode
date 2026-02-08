import React from "react";
import "./Features.css";

const Features = ({ darkMode }) => {
  return (
    <div className="features-container">
      {darkMode ? (
        <>
          {/* DARK MODE FEATURES */}
          <div className="feature-card">
            <div className="feature-icon">🌙</div>
            <p>Eye Comfort</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🧘‍♂️</div>
            <p>Low Light Friendly</p>
          </div>
        </>
      ) : (
        <>
          {/* LIGHT MODE FEATURES */}
          <div className="feature-card">
            <div className="feature-icon">🌞</div>
            <p>Bright Theme</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <p>Clear Visibility</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Features;