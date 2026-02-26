import React, { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/predict-gemini",
        { text }
      );

      setResult(response.data);
    } catch (error) {
      alert("Server error. Please try again.");
    }

    setLoading(false);
  };

  const getStatusColor = () => {
    if (!result) return "#334155";
    return result.prediction === "Phishing"
      ? "#ef4444"
      : "#22c55e";
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🛡️ AI Phishing Detection</h1>
        <p style={styles.subtitle}>
          Analyze emails, messages, or URLs instantly using AI
        </p>

        <textarea
          placeholder="Paste suspicious message or URL here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={styles.textarea}
        />

        <button onClick={analyze} style={styles.button}>
          {loading ? "Analyzing the input please wait for a while..." : "Analyze"}
        </button>

        {result && (
          <div
            style={{
              ...styles.resultBox,
              borderColor: getStatusColor(),
              backgroundColor:
                result.prediction === "Phishing"
                  ? "rgba(239,68,68,0.08)"
                  : "rgba(34,197,94,0.08)"
            }}
          >
            <div
              style={{
                ...styles.badge,
                backgroundColor: getStatusColor()
              }}
            >
              {result.prediction}
            </div>

            <p style={styles.reason}>
              {result.reason}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "system-ui, sans-serif"
  },
  card: {
    width: "100%",
    maxWidth: "700px",
    background: "#111827",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
    textAlign: "center",
    color: "#e2e8f0"
  },
  title: {
    marginBottom: "10px",
    fontSize: "28px"
  },
  subtitle: {
    marginBottom: "30px",
    fontSize: "14px",
    color: "#94a3b8"
  },
  textarea: {
    width: "100%",
    height: "140px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#1e293b",
    color: "#e2e8f0",
    padding: "15px",
    fontSize: "15px",
    outline: "none",
    resize: "none"
  },
  button: {
    marginTop: "20px",
    padding: "12px 30px",
    borderRadius: "30px",
    border: "none",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    background: "linear-gradient(135deg, #3b82f6, #6366f1)",
    color: "white",
    transition: "0.3s ease"
  },
  resultBox: {
    marginTop: "30px",
    padding: "25px",
    borderRadius: "15px",
    border: "1px solid",
    textAlign: "left"
  },
  badge: {
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: "20px",
    color: "white",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "15px"
  },
  reason: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#cbd5e1"
  }
};

export default App;