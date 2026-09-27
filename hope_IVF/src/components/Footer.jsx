import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { clinic, contact, hours, navLinks, services } from "../data/site";
import { InstagramIcon, TikTokIcon } from "./BrandIcons";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo variant="full" className="footer__logo" alt={clinic.name} />
            <p className="footer__about">
              Advanced fertility care delivered with compassion and precision,
              helping you take confident steps toward parenthood.
            </p>
            <div className="social">
              <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Hope IVF on Instagram">
                <InstagramIcon />
              </a>
              <a href={contact.tiktok} target="_blank" rel="noreferrer" aria-label="Hope IVF on TikTok">
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`}>{s.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Visit us</h4>
            <ul>
              <li>
                <a href={contact.mapLink} target="_blank" rel="noreferrer">
                  <MapPin size={16} aria-hidden="true" /> {contact.addressShort}
                </a>
              </li>
              {contact.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>
                    <Phone size={16} aria-hidden="true" /> {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${contact.emails[0]}`}>
                  <Mail size={16} aria-hidden="true" /> {contact.emails[0]}
                </a>
              </li>
            </ul>
            <dl className="hours" style={{ marginTop: 20, fontSize: "0.9rem" }}>
              {hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {clinic.fullName}. All rights reserved.
          </span>
          <span>{clinic.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
