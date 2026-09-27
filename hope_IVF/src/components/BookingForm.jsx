import { useState } from "react";
import { Lock } from "lucide-react";
import { contact, services } from "../data/site";
import { track } from "../lib/track";
import { WhatsAppIcon } from "./BrandIcons";

const emptyForm = { name: "", phone: "", service: "", message: "" };

// There's no backend yet, so the request is sent as a pre-filled WhatsApp message.
export default function BookingForm({ title = "Request an appointment", placement = "contact", showMessage = true }) {
  const [form, setForm] = useState(emptyForm);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      "Hello Hope IVF, I'd like to book a consultation.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.service && `Interested in: ${form.service}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    track("booking_submit", { placement, service: form.service || "general" });
    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  };

  const id = (name) => `${placement}-${name}`;

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div>
        <h2>{title}</h2>
        <p className="muted" style={{ marginTop: 6 }}>
          Leave your details and our team will get back to you to confirm a time.
        </p>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor={id("name")}>Full name</label>
          <input id={id("name")} name="name" required autoComplete="name" value={form.name} onChange={update} />
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>Phone number</label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="07XX XXX XXX"
            value={form.phone}
            onChange={update}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor={id("service")}>I'm interested in</label>
        <select id={id("service")} name="service" value={form.service} onChange={update}>
          <option value="">Not sure yet — general consultation</option>
          {services.map((s) => (
            <option key={s.id} value={s.short}>
              {s.short}
            </option>
          ))}
        </select>
      </div>

      {showMessage && (
        <div className="field">
          <label htmlFor={id("message")}>Message (optional)</label>
          <textarea id={id("message")} name="message" value={form.message} onChange={update} />
        </div>
      )}

      <button type="submit" className="btn btn--primary btn--block">
        <WhatsAppIcon size={18} /> Request my appointment
      </button>
      <p className="form__note">
        <Lock size={13} aria-hidden="true" /> Opens WhatsApp with your request ready to send. Your
        information is kept completely confidential.
      </p>
    </form>
  );
}
