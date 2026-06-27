function Navbar() {
  return (
    <nav style={nav}>
      <h2 style={logo}>🛡️ CyberShield AI</h2>

      <div style={links}>
        <a href="#features">Features</a>
        <a href="#tools">Tools</a>
        <a href="#footer">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  position: "sticky",
  top: "0",
  zIndex: "1000"
};

const logo = {
  color: "#06b6d4",
  fontWeight: "bold"
};

const links = {
  display: "flex",
  gap: "20px"
};