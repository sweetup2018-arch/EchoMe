import React, { useState } from "react";
import "./App.css";
import Processing from "./Processing";
import Result from "./Result";
import Chat from "./Chat";

function App() {
  const [text, setText] = useState("");
  const [page, setPage] = useState("input");
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setPage("processing");

    try {
      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text }),
      });

      const data = await response.json();
      setAnalysisResult(data);
      setPage("result");
    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalysisResult({
        mental_state: "Normal",
        confidence: 70,
        explanation: "Unable to analyze at this time.",
      });
      setPage("result");
    }
  };

  return (
    <div className="container">
      {page === "input" && (
        <>
          <h1 className="title">EchoMe</h1>
          <p className="subtitle">Share what's on your mind!</p>

          <textarea
            className="text-box"
            placeholder="Enter your text here (journal entry / thoughts)"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button className="analyze-btn" onClick={handleAnalyze}>
            Analyze Text
          </button>
        </>
      )}

      {page === "processing" && <Processing />}

      {page === "result" && analysisResult && (
        <Result
          result={analysisResult}
          onChat={() => setPage("chat")}
          onReanalyze={() => {
            setText("");
            setAnalysisResult(null);
            setPage("input");
          }}
        />
      )}

      {page === "chat" && (
        <Chat mentalState={analysisResult?.mental_state || "Normal"} />
      )}
    </div>
  );
}

export default App;