import Navbar from "./components/Navbar";
import Features from "./components/Features";
import Tools from "./components/Tools";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div style={{
        textAlign: "center",
        padding: "80px 20px"
      }}>
        <h1 style={{
          fontSize: "45px",
          background: "linear-gradient(90deg,#06b6d4,#a855f7)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}>
          🛡️ CyberShield AI
        </h1>

        <p style={{
          fontSize: "18px",
          opacity: 0.8,
          marginTop: "10px"
        }}>
          AI Powered Cyber Security Dashboard for URL, Password & Threat Detection
        </p>

        <button style={{
          marginTop: "20px",
          padding: "12px 20px",
          background: "#06b6d4",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold"
        }}>
          🚀 Try Tools
        </button>
      </div>

      <Tools />
      <Footer />
    </>
  );
}

export default App;