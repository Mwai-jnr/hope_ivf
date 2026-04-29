import { motion } from "framer-motion";

const doctors = [
  {
    name: "Dr. Zahra M.",
    specialty: "Fertility Specialist",
    desc: "Expert in IVF and reproductive endocrinology."
  },
  {
    name: "Dr. Ali K.",
    specialty: "Embryologist",
    desc: "Specialist in embryo development and lab procedures."
  },
  {
    name: "Dr. Sarah N.",
    specialty: "Gynecologist",
    desc: "Focused on women’s reproductive health and care."
  }
];

export default function Doctors() {
  return (
    <section style={{ padding: "100px 20px" }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        
        <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
          Our Specialists
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px"
          }}
        >
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              style={{
                padding: "25px",
                borderRadius: "16px",
                background: "var(--bg-secondary)"
              }}
            >
              <div
                style={{
                  height: "180px",
                  background: "#ccc",
                  borderRadius: "10px",
                  marginBottom: "15px"
                }}
              />

              <h3>{doc.name}</h3>
              <p style={{ color: "var(--accent)" }}>
                {doc.specialty}
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
                {doc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}