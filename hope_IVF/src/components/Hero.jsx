import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, HeartHandshake } from "lucide-react";
import { contact } from "../data/site";
import { WhatsAppIcon } from "./BrandIcons";
import heroPhoto from "../assets/photos/hero-mother-baby.jpg";
import doctorPhoto from "../assets/clinic/office.jpg";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const sellingPoints = [
  "Female fertility specialist, 10+ years' experience",
  "Sharia-compliant, completely confidential care",
  "We speak English, Arabic & Swahili",
];

const whatsappHello = `${contact.whatsapp}?text=${encodeURIComponent(
  "Hello Hope IVF, I'd like some advice about fertility treatment."
)}`;

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <motion.span className="eyebrow" {...fadeUp(0)}>
            Fertility &amp; IVF Centre · Parklands, Nairobi
          </motion.span>

          <motion.h1 {...fadeUp(0.1)}>
            Your journey to parenthood <em>starts here</em>
          </motion.h1>

          <motion.p className="hero__lead" {...fadeUp(0.2)}>
            Personalised, faith-aligned fertility care from a specialist who
            listens — IVF, IUI, egg freezing and more, in a private and
            supportive clinic.
          </motion.p>

          <motion.ul className="hero__points" {...fadeUp(0.25)}>
            {sellingPoints.map((point) => (
              <li key={point}>
                <span className="tick">
                  <Check size={14} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </motion.ul>

          <motion.div className="hero__actions" {...fadeUp(0.3)}>
            <Link to="/contact" className="btn btn--primary btn--lg">
              Book a consultation <ArrowRight size={18} />
            </Link>
            <a
              href={whatsappHello}
              target="_blank"
              rel="noreferrer"
              className="btn btn--whatsapp btn--lg"
              data-placement="hero"
            >
              <WhatsAppIcon size={20} /> Chat on WhatsApp
            </a>
          </motion.div>

          <motion.p className="hero__micro" {...fadeUp(0.35)}>
            Free expert advice on WhatsApp · Open Monday to Saturday
          </motion.p>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__ring" />
          <img
            src={heroPhoto}
            alt="A smiling mother in hijab holding her baby"
            className="hero__photo"
            fetchPriority="high"
          />

          <Link to="/doctors" className="float-card float-card--a">
            <img src={doctorPhoto} alt="" className="float-card__avatar" />
            <div>
              <strong>Dr. Zahra Omar</strong>
              Fertility specialist · OB/GYN
            </div>
          </Link>

          <div className="float-card float-card--b">
            <span className="icon-badge icon-badge--accent">
              <HeartHandshake size={18} aria-hidden="true" />
            </span>
            <div>
              <strong>1,500+ families</strong>
              95% patient satisfaction
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
