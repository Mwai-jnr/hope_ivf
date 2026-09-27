import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { contact, hours } from "../data/site";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./BrandIcons";
import newborn from "../assets/photos/newborn-henna.jpg";

export default function CtaBand() {
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="container">
        <Reveal className="cta cta--photo" style={{ "--cta-photo": `url(${newborn})` }}>
          <div>
            <h2>Ready to take the first step?</h2>
            <p>
              Book a consultation with our fertility team. We'll listen, answer
              your questions and help you understand your options.
            </p>
            <dl className="hours">
              {hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="cta__actions">
            <Link to="/contact" className="btn btn--light">
              Book a consultation
            </Link>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="btn btn--outline-light" data-placement="cta-band">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
            <a href={contact.phones[0].href} className="btn btn--outline-light" data-placement="cta-band">
              <Phone size={18} /> Call us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
