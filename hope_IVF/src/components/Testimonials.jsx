import { Quote } from "lucide-react";
import { testimonials } from "../data/site";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Stories of hope</span>
          <h2>From our families</h2>
        </Reveal>

        <div className="grid grid--2">
          {testimonials.map((t, i) => (
            <Reveal
              as="figure"
              key={i}
              delay={i * 0.06}
              className={`card quote-card ${t.featured ? "quote-card--feature" : ""}`}
            >
              <div className="quote-card__body">
                <Quote className="quote-mark" size={28} aria-hidden="true" />
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.author}</strong> · {t.role}
                </figcaption>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
