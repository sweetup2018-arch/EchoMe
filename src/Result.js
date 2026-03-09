import React from "react";
import "./Result.css";

function Result({ result, onChat, onReanalyze }) {
  const { mental_state, confidence, explanation } = result;

  const suggestions = {
    Normal: [
      "Keep up your healthy habits",
      "Practice gratitude daily",
    ],
    Stressed: [
      "Take short breaks and practice relaxation",
      "Talk to someone you trust",
    ],
    Anxious: [
      "Try deep breathing exercises",
      "Limit caffeine and practice mindfulness",
    ],
    Depressed: [
      "Reach out to a friend or family member",
      "Consider speaking with a mental health professional",
    ],
  };

  const tips = suggestions[mental_state] || suggestions["Normal"];

  return (
    <>
      <h2 className="result-title">
        A quick look at how you're feeling...
      </h2>

      <div className="result-box">
        <p>Detected State: {mental_state}</p>
        <p>Confidence Score: {confidence}%</p>
      </div>

      <p className="result-explanation">{explanation}</p>

      <div className="suggestion-box">
        <ul>
          {tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      <button className="chat-btn" onClick={onChat}>
        Talk to AI Assistant
      </button>

      <button className="reanalyze-btn" onClick={onReanalyze}>
        Analyze New Text
      </button>

      <p className="result-disclaimer">
        This is not a medical diagnosis. Please consult a professional if required.
      </p>
    </>
  );
}

export default Result;