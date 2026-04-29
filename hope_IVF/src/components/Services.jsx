import { motion } from "framer-motion";
import { HeartPulse, Baby, FlaskConical, Users } from "lucide-react";

const services = [
  {
    title: "IVF Treatment",
    desc: "Advanced in vitro fertilization to support complex fertility needs.",
    icon: <FlaskConical size={30} />
  },
  {
    title: "IUI Procedure",
    desc: "A less invasive fertility treatment to improve chances of conception.",
    icon: <HeartPulse size={30} />
  },
  {
    title: "Egg Freezing",
    desc: "Preserve fertility and plan your future with confidence.",
    icon: <Baby size={30} />
  },
  {
    title: "Male Fertility",
    desc: "Comprehensive assessment and treatment for male factor infertility.",
    icon: <Users size={30} />
  }
];

export default function Services() {
  return (
    <section
      style={{
        padding: "100px 20px",
        background: "var(--bg-secondary)"
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <h2 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
            Our Services
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Personalized fertility treatments tailored to your journey.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px"
          }}
        >
         {services.map((service, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    style={{
      position: "relative",
      padding: "30px",
      borderRadius: "18px",
      background: "var(--bg-primary)",
      border: "1px solid rgba(255,255,255,0.05)",
      overflow: "hidden",
      cursor: "pointer"
    }}
  >
    {/* Glow Effect */}
    <motion.div
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at top left, rgba(233,30,99,0.15), transparent 70%)",
      }}
    />

    {/* Gold Accent Line */}
    <motion.div
      initial={{ width: "0%" }}
      whileHover={{ width: "100%" }}
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: "2px",
        background:
          "linear-gradient(90deg, var(--accent), var(--gold))"
      }}
    />

    {/* Icon */}
    <div
      style={{
        marginBottom: "15px",
        background:
          "linear-gradient(135deg, var(--accent), var(--gold))",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }}
    >
      {service.icon}
    </div>

    {/* Title */}
    <h3 style={{ marginBottom: "10px" }}>
      {service.title}
    </h3>

    {/* Description */}
    <p
      style={{
        color: "var(--text-secondary)",
        fontSize: "14px",
        lineHeight: "1.6"
      }}
    >
      {service.desc}
    </p>
  </motion.div>
))}
        </div>
      </div>
    </section>
  );
}