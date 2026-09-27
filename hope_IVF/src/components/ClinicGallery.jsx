import { MapPin } from "lucide-react";
import { contact } from "../data/site";
import Reveal from "./Reveal";
import reception from "../assets/clinic/reception.jpg";
import treatmentRoom from "../assets/clinic/treatment-room.jpg";
import logoSign from "../assets/clinic/logo-sign.jpg";

export default function ClinicGallery() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">Visit our clinic</span>
            <h2>A calm, private space in the heart of Parklands</h2>
          </div>
          <a
            href={contact.mapLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn--ghost"
          >
            <MapPin size={16} /> Get directions
          </a>
        </Reveal>

        <div className="gallery">
          <Reveal className="gallery__main">
            <img src={reception} alt="The Hope IVF reception desk" loading="lazy" />
          </Reveal>
          <Reveal delay={0.06}>
            <img src={logoSign} alt="The illuminated Hope IVF sign" loading="lazy" />
          </Reveal>
          <Reveal delay={0.12}>
            <img src={treatmentRoom} alt="A private treatment room" loading="lazy" />
          </Reveal>
        </div>
        <p className="gallery__caption">
          <MapPin size={16} aria-hidden="true" /> {contact.addressLines.join(", ")}
        </p>
      </div>
    </section>
  );
}
