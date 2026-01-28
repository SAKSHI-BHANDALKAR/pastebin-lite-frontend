import { useState } from "react";
import { API_BASE } from "../config";

export default function CreatePaste() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) {
      alert("Paste content cannot be empty");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/api/pastes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          ttl_seconds: ttl ? Number(ttl) : undefined,
          max_views: maxViews ? Number(maxViews) : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // frontend link (React app)
      const frontendUrl = data.url.replace(":3000", ":3001");

      setResult(frontendUrl);
      setContent("");
      setTtl("");
      setMaxViews("");
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Backend not reachable");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Pastebin Lite</h1>
        <p style={styles.subtitle}>Create quick, shareable pastes</p>

        <textarea
          placeholder="✍️ Write your paste here..."
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setResult("");
          }}
          rows={10}
          style={styles.textarea}
        />

        <div style={styles.row}>
          <input
            type="number"
            placeholder="⏳ Expiry (seconds)"
            value={ttl}
            onChange={(e) => setTtl(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="👁 Max views"
            value={maxViews}
            onChange={(e) => setMaxViews(e.target.value)}
            style={styles.input}
          />
        </div>

        <button
          onClick={handleSubmit}
          style={{
            ...styles.button,
            opacity: !content.trim() || loading ? 0.6 : 1,
            cursor: !content.trim() || loading ? "not-allowed" : "pointer",
          }}
          disabled={!content.trim() || loading}
        >
          {loading ? "Creating..." : "🚀 Create Paste"}
        </button>

        {result && (
          <div style={styles.resultBox}>
            <p style={{ margin: 0, fontWeight: "bold" }}>Your paste link</p>
            <a href={result} target="_blank" rel="noreferrer" style={styles.link}>
              {result}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #f6f9fc, #e9eff5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "800px",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: {
    textAlign: "center",
    marginBottom: "5px",
    fontSize: "32px",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#666",
  },
  textarea: {
    width: "100%",
    padding: "14px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    resize: "vertical",
    outline: "none",
  },
  row: {
    display: "flex",
    gap: "10px",
    marginTop: "12px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    marginTop: "18px",
    width: "100%",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "white",
  },
  resultBox: {
    marginTop: "20px",
    padding: "12px",
    background: "#f1f5ff",
    borderRadius: "8px",
    wordBreak: "break-all",
  },
  link: {
    color: "#1d4ed8",
    textDecoration: "none",
  },
};
