import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      style={{
        position: "fixed",
        inset: 0,
        background: "#0B0B0B",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: "center" }}
      >
        <motion.img
          src={logo}
          alt="Hope IVF"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5
          }}
          style={{
            height: "110px",
            marginBottom: "10px"
          }}
        />

        {/* Subtle loading bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ duration: 2 }}
          style={{
            height: "2px",
            background: "var(--accent)",
            margin: "auto",
            borderRadius: "2px"
          }}
        />
      </motion.div>
    </motion.div>
  );
}