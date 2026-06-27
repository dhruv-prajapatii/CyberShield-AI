function Features() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>🔐 AI Security Features</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>
        
        <div style={cardStyle}>
          <h3>🛡️ Threat Detection</h3>
          <p>AI detect malware & attacks</p>
        </div>

        <div style={cardStyle}>
          <h3>🔍 Phishing Checker</h3>
          <p>Check fake websites instantly</p>
        </div>

        <div style={cardStyle}>
          <h3>📊 Security Reports</h3>
          <p>Get AI generated reports</p>
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  width: "200px",
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

export default Features;