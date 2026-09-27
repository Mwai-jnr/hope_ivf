import { Check, Phone } from "lucide-react";
import { contact } from "../data/site";
import BookingForm from "./BookingForm";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./BrandIcons";
import bookingPhoto from "../assets/photos/mother-child-embrace.jpg";

const reassurances = [
  "No referral needed — book directly",
  "A private, unhurried first consultation",
  "Clear explanation of your options and costs",
  "Everything you share stays confidential",
];

export default function BookingSection() {
  return (
    <section className="section booking" id="book">
      <div className="container booking__grid">
        <Reveal className="booking__intro">
          <span className="eyebrow">Take the first step</span>
          <h2>Book your consultation today</h2>
          <p>
            Wherever you are in your journey, a conversation with our team is
            the best place to start. Not ready to book? Ask us anything on
            WhatsApp — expert advice is free.
          </p>
          <ul className="checklist">
            {reassurances.map((r) => (
              <li key={r}>
                <span className="tick">
                  <Check size={14} aria-hidden="true" />
                </span>
                {r}
              </li>
            ))}
          </ul>
          <div className="booking__contact">
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" data-placement="booking-section">
              <WhatsAppIcon size={18} /> Free advice on WhatsApp
            </a>
            <a href={contact.phones[0].href} data-placement="booking-section">
              <Phone size={18} aria-hidden="true" /> {contact.phones[0].label}
            </a>
          </div>
          <img src={bookingPhoto} alt="A mother in a floral hijab cuddling her child" className="booking__photo" loading="lazy" />
        </Reveal>

        <Reveal delay={0.1}>
          <BookingForm title="Request an appointment" placement="home" showMessage={false} />
        </Reveal>
      </div>
    </section>
  );
}
