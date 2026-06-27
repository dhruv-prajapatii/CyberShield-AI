import { useState } from "react";

function Tools() {
  const [url, setUrl] = useState("");
  const [password, setPassword] = useState("");

  const [file, setFile] = useState("");

  const [loading, setLoading] = useState(false);

  const [urlResult, setUrlResult] = useState("");
  const [passResult, setPassResult] = useState("");
  const [fileResult, setFileResult] = useState("");

  // 🔍 URL CHECK
  const handleScan = async () => {
    if (!url) return;

    setLoading(true);
    setUrlResult("");

    try {
      const res = await fetch("http://127.0.0.1:5000/check-url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();
      setUrlResult(data.result);
    } catch (error) {
      setUrlResult("❌ Server Error");
    }

    setLoading(false);
  };

  // 🔐 PASSWORD CHECK
  const checkPassword = async () => {
    if (!password) return;

    setPassResult("");

    try {
      const res = await fetch("http://127.0.0.1:5000/check-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      setPassResult(data.result);
    } catch (error) {
      setPassResult("❌ Server Error");
    }
  };

  // 🛡️ FILE SCANNER (NEW FEATURE)
  const scanFile = async () => {
    if (!file) return;

    setFileResult("");

    try {
      const res = await fetch("http://127.0.0.1:5000/scan-file", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ filename: file }),
      });

      const data = await res.json();
      setFileResult(data.result);
    } catch (error) {
      setFileResult("❌ Server Error");
    }
  };

  return (
    <div style={container}>
      <h2>🧠 Cyber AI Dashboard</h2>

      <div style={grid}>

        {/* 🔍 URL CHECKER */}
        <div style={card}>
          <h3>🔍 Phishing URL Checker</h3>

          <input
            style={input}
            placeholder="Enter URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button style={button} onClick={handleScan}>
            {loading ? "Scanning..." : "Scan URL"}
          </button>

          {urlResult && <div style={resultBox}>{urlResult}</div>}
        </div>

        {/* 🔐 PASSWORD CHECKER */}
        <div style={card}>
          <h3>🔐 Password Strength Checker</h3>

          <input
            style={input}
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={button} onClick={checkPassword}>
            Check Strength
          </button>

          {passResult && <div style={resultBox}>{passResult}</div>}
        </div>

        {/* 🛡️ MALWARE FILE SCANNER */}
        <div style={card}>
          <h3>🛡️ Malware File Scanner</h3>

          <input
            style={input}
            placeholder="Enter file name (e.g. app.exe)"
            value={file}
            onChange={(e) => setFile(e.target.value)}
          />

          <button style={button} onClick={scanFile}>
            Scan File
          </button>

          {fileResult && <div style={resultBox}>{fileResult}</div>}
        </div>

        {/* 🌐 IP CHECK (DUMMY) */}
        <div style={card}>
          <h3>🌐 IP Security Check</h3>
          <p style={{ opacity: 0.6, fontSize: "13px" }}>
            🔒 Coming Soon
          </p>
        </div>

      </div>
    </div>
  );
}

export default Tools;

/* ===== STYLES ===== */

const container = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "30px",
  textAlign: "center",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "20px",
  marginTop: "30px",
  width: "100%",
  maxWidth: "1100px",
};

const card = {
  background: "rgba(255,255,255,0.06)",
  padding: "22px",
  borderRadius: "18px",
  border: "1px solid rgba(6,182,212,0.2)",
  boxShadow: "0 0 25px rgba(6,182,212,0.15)",
  backdropFilter: "blur(12px)",
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
};

const button = {
  padding: "10px",
  width: "100%",
  background: "#06b6d4",
  border: "none",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer",
  borderRadius: "8px",
};

const resultBox = {
  marginTop: "10px",
  padding: "10px",
  borderRadius: "8px",
  background: "rgba(0,0,0,0.3)",
  color: "#06b6d4",
  fontSize: "13px",
  border: "1px solid rgba(6,182,212,0.3)",
};