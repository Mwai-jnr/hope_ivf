import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Microscope, Clock } from "lucide-react";

const features = [
  {
    title: "Personalized Care",
    desc: "Every treatment plan is tailored to your unique fertility journey.",
    icon: <HeartHandshake size={26} />
  },
  {
    title: "Advanced Technology",
    desc: "We use modern reproductive technology for accurate and effective treatment.",
    icon: <Microscope size={26} />
  },
  {
    title: "Confidential & Ethical",
    desc: "Your privacy and dignity are respected at every stage of care.",
    icon: <ShieldCheck size={26} />
  },
  {
    title: "Timely Support",
    desc: "Quick responses, consistent follow-ups, and dedicated patient support.",
    icon: <Clock size={26} />
  }
];

export default function WhyChooseUs() {
  return (
    <section style={{ padding: "100px 20px" }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <h2 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
            Why Choose Us
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Compassionate care backed by science and experience.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px"
          }}
        >
          {features.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -8 }}
    style={{
      position: "relative",
      padding: "25px",
      borderRadius: "14px",
      background: "var(--bg-secondary)",
      border: "1px solid rgba(255,255,255,0.05)",
      overflow: "hidden",
      cursor: "pointer"
    }}
  >
    {/* Glow */}
    <motion.div
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at top, rgba(212,175,55,0.12), transparent 70%)"
      }}
    />

    {/* Gold Line */}
    <motion.div
      initial={{ width: "0%" }}
      whileHover={{ width: "100%" }}
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: "2px",
        background: "var(--gold)"
      }}
    />

    <div style={{ marginBottom: "15px", color: "var(--gold)" }}>
      {item.icon}
    </div>

    <h3 style={{ marginBottom: "10px" }}>{item.title}</h3>

    <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
      {item.desc}
    </p>
  </motion.div>
))}
        </div>
      </div>
    </section>
  );
}