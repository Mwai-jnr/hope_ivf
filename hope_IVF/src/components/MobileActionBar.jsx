import { Link } from "react-router-dom";
import { CalendarCheck, Phone } from "lucide-react";
import { contact } from "../data/site";
import { WhatsAppIcon } from "./BrandIcons";

// Always-visible contact actions on phones.
export default function MobileActionBar() {
  return (
    <nav className="action-bar" aria-label="Quick contact">
      <a href={contact.phones[0].href} data-placement="mobile-bar">
        <Phone size={20} aria-hidden="true" />
        Call
      </a>
      <a href={contact.whatsapp} target="_blank" rel="noreferrer" data-placement="mobile-bar" className="action-bar__wa">
        <WhatsAppIcon size={20} />
        WhatsApp
      </a>
      <Link to="/contact" className="action-bar__book">
        <CalendarCheck size={20} aria-hidden="true" />
        Book
      </Link>
    </nav>
  );
}
