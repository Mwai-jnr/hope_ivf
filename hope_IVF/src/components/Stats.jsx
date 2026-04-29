import { motion } from "framer-motion";

const stats = [
  { number: "1,200+", label: "Successful Treatments" },
  { number: "95%", label: "Patient Satisfaction" },
  { number: "10+", label: "Years Experience" },
  { number: "24/7", label: "Support Available" }
];

export default function Stats() {
  return (
    <section style={{ padding: "80px 20px" }}>
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "30px",
          textAlign: "center"
        }}
      >
        {stats.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 style={{ color: "var(--accent)", fontSize: "2.2rem" }}>
              {item.number}
            </h2>
            <p style={{ color: "var(--text-secondary)" }}>{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}