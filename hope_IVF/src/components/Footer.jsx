import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-secondary)",
        padding: "60px 20px 30px"
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "40px"
        }}
      >
        {/* Brand */}
        <div>
          <img src={logo} alt="Hope IVF" style={{ height: "60px" }} />
          <p
            style={{
              marginTop: "15px",
              color: "var(--text-secondary)",
              fontSize: "14px",
              lineHeight: "1.6"
            }}
          >
            Advanced fertility care delivered with compassion and precision,
            helping you take confident steps toward parenthood.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ marginBottom: "15px" }}>Quick Links</h4>
          <p style={{ color: "var(--text-secondary)" }}>Home</p>
          <p style={{ color: "var(--text-secondary)" }}>Services</p>
          <p style={{ color: "var(--text-secondary)" }}>Doctors</p>
          <p style={{ color: "var(--text-secondary)" }}>Contact</p>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ marginBottom: "15px" }}>Contact</h4>
          <p style={{ color: "var(--text-secondary)" }}>
            PMC Plaza, Parklands, Nairobi
          </p>
          <p style={{ color: "var(--text-secondary)" }}>
            +254 116 095 891
          </p>
          <p style={{ color: "var(--text-secondary)" }}>
            hopeifivf@gmail.com
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          marginTop: "40px",
          paddingTop: "20px",
          textAlign: "center",
          color: "var(--text-secondary)",
          fontSize: "13px"
        }}
      >
        © {new Date().getFullYear()} Hope IVF Centre. All rights reserved.
      </div>
    </footer>
  );
}