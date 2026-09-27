import { contact } from "../data/site";
import { WhatsAppIcon } from "./BrandIcons";

export default function WhatsApp() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="whatsapp"
      data-placement="floating"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
      <span>Chat with us</span>
    </a>
  );
}
