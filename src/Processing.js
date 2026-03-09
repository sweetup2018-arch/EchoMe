import React from "react";
import "./Processing.css";

function Processing() {
  return (
    <>
      <h2 className="processing-title">
        Analyzing your input…
      </h2>

      <div className="processing-badge">
        Processing
      </div>

      <div className="processing-bars">
        <div className="progress-bar-main"></div>
        <div className="progress-bar-secondary"></div>
      </div>

      <p className="processing-subtitle">
        Understanding your thoughts and emotions…
      </p>
    </>
  );
}

export default Processing;