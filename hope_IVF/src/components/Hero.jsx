import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import DNAHelix from "./DNAHelix";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 20px"
      }}
    >
      {/* Pink Glow */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(233,30,99,0.25), transparent 70%)",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          filter: "blur(80px)",
          zIndex: 0
        }}
      />

      {/* Gold Glow */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.15), transparent 70%)",
          bottom: "10%",
          right: "20%",
          filter: "blur(100px)",
          zIndex: 0
        }}
      />

      {/* Helix */}
      <DNAHelix />

      {/* Content */}
      <div
        style={{
          maxWidth: "900px",
          textAlign: "center",
          zIndex: 2
        }}
      >
        {/* Logo */}
<motion.img
  src={logo}
  alt="Hope IVF"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  style={{
    height: "130px",
    marginBottom: "10px"
  }}
/>

{/* Clinic Name */}
{/* <p
  style={{
    fontSize: "13px",
    letterSpacing: "3px",
    color: "var(--text-secondary)",
    marginBottom: "20px"
  }}
>
  HOPE INTERNATIONAL FERTILITY & IVF CENTRE
</p> */}



        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            lineHeight: "1.2",
            marginBottom: "20px"
          }}
        >
          Your Journey to Parenthood{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #E91E63, #D4AF37)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Starts Here
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            color: "var(--text-secondary)",
            fontSize: "18px",
            marginBottom: "40px"
          }}
        >
          Advanced fertility care delivered with compassion, precision, and
          unwavering commitment to your dream of family.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}
        >
          {/* Primary */}
          <button
            style={{
              background: "linear-gradient(90deg, #E91E63, #D4AF37)",
              padding: "14px 30px",
              borderRadius: "30px",
              border: "none",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(212,175,55,0.3)"
            }}
          >
            Book Appointment
          </button>

          {/* Secondary */}
          <button
            style={{
              background: "transparent",
              padding: "14px 30px",
              borderRadius: "30px",
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            Explore Services
          </button>
        </motion.div>
      </div>
    </section>
  );
}
