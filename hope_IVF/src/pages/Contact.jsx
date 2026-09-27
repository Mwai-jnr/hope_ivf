import { Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import reception from "../assets/clinic/reception.jpg";
import treatmentRoom from "../assets/clinic/treatment-room.jpg";
import { contact, hours } from "../data/site";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import BookingForm from "../components/BookingForm";

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact us" title="Book a consultation">
        Reach out to book an appointment or ask any questions. We're here to
        guide you with expertise and empathy.
      </PageHeader>

      <section className="container contact">
        <Reveal className="contact__info">
          <a className="emergency" href={contact.phones[0].href} data-placement="contact-emergency">
            <Siren size={22} aria-hidden="true" />
            {contact.emergency}
          </a>

          <a className="card info-item" href={contact.mapLink} target="_blank" rel="noreferrer">
            <span className="icon-badge"><MapPin size={22} /></span>
            <div>
              <h3>Visit</h3>
              {contact.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </a>

          <div className="card info-item">
            <span className="icon-badge"><Phone size={22} /></span>
            <div>
              <h3>Call</h3>
              {contact.phones.map((p) => (
                <p key={p.href}>
                  <a href={p.href} style={{ textDecoration: "none" }}>{p.label}</a>
                </p>
              ))}
            </div>
          </div>

          <div className="card info-item">
            <span className="icon-badge"><Mail size={22} /></span>
            <div>
              <h3>Email</h3>
              {contact.emails.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`} style={{ textDecoration: "none" }}>{email}</a>
                </p>
              ))}
            </div>
          </div>

          <div className="card info-item">
            <span className="icon-badge"><Clock size={22} /></span>
            <div style={{ flex: 1 }}>
              <h3>Working hours</h3>
              <dl className="hours">
                {hours.map((h) => (
                  <div key={h.days}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <BookingForm placement="contact" />
        </Reveal>
      </section>

      <section className="container">
        <div className="photo-strip">
          <img src={reception} alt="Reception at Hope IVF Centre, PMC Plaza" loading="lazy" />
          <img src={treatmentRoom} alt="A treatment room at Hope IVF Centre" loading="lazy" />
        </div>
      </section>

      <section className="container" style={{ marginTop: 20 }}>
        <iframe
          className="map"
          title="Map showing Hope IVF Centre at PMC Plaza, Parklands"
          src={contact.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
