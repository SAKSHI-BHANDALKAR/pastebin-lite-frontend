import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE } from "../config";

export default function ViewPaste() {
  const { id } = useParams();
  const [paste, setPaste] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/pastes/${id}`)
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Paste not found");
        }
        return res.json();
      })
      .then((data) => {
        setPaste(data.content);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(paste);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "40px" }}>Loading...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center", marginTop: "40px" }}>{error}</h2>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>📄 Your Paste</h1>

        <pre style={styles.pasteBox}>{paste}</pre>

        <div style={styles.actions}>
          <button onClick={copyToClipboard} style={styles.button}>
            {copied ? "✅ Copied" : "📋 Copy"}
          </button>

          <Link to="/" style={styles.back}>
            ← Create new paste
          </Link>
        </div>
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
    maxWidth: "900px",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  pasteBox: {
    background: "linear-gradient(135deg, #0f172a, #020617)",
    color: "#e5e7eb",
    padding: "20px",
    borderRadius: "10px",
    whiteSpace: "pre-wrap",
    overflowX: "auto",
    minHeight: "220px",
    fontSize: "15px",
  },
  actions: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#4f46e5",
    color: "white",
    fontSize: "14px",
  },
  back: {
    textDecoration: "none",
    color: "#1d4ed8",
    fontWeight: "500",
  },
};
