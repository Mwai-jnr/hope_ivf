import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { doctor } from "../data/site";
import Reveal from "./Reveal";
import doctorPhoto from "../assets/clinic/office.jpg";

const highlights = [
  "Specialist Obstetrician & Gynaecologist",
  "IVF training, Archish IVF (India)",
  "500+ infertility patients treated",
  "Speaks English, Arabic & Swahili",
];

export default function DoctorSpotlight() {
  return (
    <section className="section">
      <div className="container spotlight">
        <Reveal className="spotlight__media">
          <img src={doctorPhoto} alt={`${doctor.name} in her consultation room`} loading="lazy" />
          <div className="spotlight__badge">
            <strong>{doctor.experience}</strong>
            <span>in women's health &amp; fertility</span>
          </div>
        </Reveal>

        <Reveal className="spotlight__body" delay={0.1}>
          <span className="eyebrow">Meet your specialist</span>
          <h2>Care from a doctor who truly listens</h2>
          <p className="spotlight__lead">
            {doctor.name} guides your care personally, from your very first
            conversation. Her approach is holistic, empathetic and always
            centred on you — with time to answer every question.
          </p>
          <ul className="checklist checklist--cols">
            {highlights.map((h) => (
              <li key={h}>
                <span className="tick">
                  <Check size={14} aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div className="spotlight__actions">
            <Link to="/contact" className="btn btn--primary">
              Book with Dr. Zahra <ArrowRight size={18} />
            </Link>
            <Link to="/doctors" className="text-link">
              Read her full profile <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
