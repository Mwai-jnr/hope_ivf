import { motion } from "framer-motion";
import { useState } from "react";

const data = [
  "After years of trying, we finally became parents. Thank you!",
  "Professional and compassionate care throughout our journey.",
  "The best fertility clinic experience we could have hoped for."
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  return (
    <section style={{ padding: "80px 20px" }}>
      <div style={{ maxWidth: "700px", margin: "auto", textAlign: "center" }}>
        
        <h2>What Our Patients Say</h2>

        <motion.p
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginTop: "20px", color: "var(--text-secondary)" }}
        >
          "{data[index]}"
        </motion.p>

        <div style={{ marginTop: "20px" }}>
          <button onClick={() => setIndex((index + 1) % data.length)}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
}