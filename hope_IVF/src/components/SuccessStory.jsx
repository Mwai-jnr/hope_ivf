import { motion } from "framer-motion";

export default function SuccessStory() {
  return (
    <section
      style={{
        padding: "100px 20px",
        background: "var(--bg-secondary)"
      }}
    >
      <div style={{ maxWidth: "800px", margin: "auto", textAlign: "center" }}>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ marginBottom: "20px" }}
        >
          A Story of Hope
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{
            color: "var(--text-secondary)",
            lineHeight: "1.7",
            fontSize: "16px"
          }}
        >
          After years of trying and multiple failed attempts, we finally found
          hope. The care, support, and expertise we received made all the
          difference. Today, we are proud parents — and forever grateful.
        </motion.p>

        <p
          style={{
            marginTop: "20px",
            color: "var(--accent)",
            fontWeight: "500"
          }}
        >
          — A Happy Family
        </p>
      </div>
    </section>
  );
}