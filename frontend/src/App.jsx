import React, { useState } from "react";

function App() {
  const [videoUrl, setVideoUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    setSummary("");

    try {
      const response = await fetch("http://localhost:8000/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: videoUrl }),
      });

      const data = await response.json();

      if (data.summary) {
        setSummary(data.summary);
      } else {
        setSummary("❌ Error: " + data.error);
      }
    } catch (err) {
      setSummary("❌ Request failed: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2> YouTube Video Summarizer</h2>
      <input
        type="text"
        placeholder="Enter YouTube video URL"
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
        style={{ width: "400px", padding: "0.5rem" }}
      />
      <button
        onClick={handleSummarize}
        style={{ marginLeft: "10px", padding: "0.5rem 1rem" }}
      >
        Summarize
      </button>

      {loading && <p>⏳ Generating summary...</p>}
      {summary && (
        <div style={{ marginTop: "1rem", whiteSpace: "pre-line" }}>
          <h3>📝 Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;   