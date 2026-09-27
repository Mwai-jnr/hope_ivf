import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { faqs } from "../data/site";
import Reveal from "./Reveal";
import photo from "../assets/photos/mother-daughter-hijab.jpg";

export default function Faq() {
  return (
    <section className="section section--alt" id="faq">
      <div className="container faq">
        <Reveal className="faq__intro">
          <span className="eyebrow">Questions &amp; answers</span>
          <h2>Everything you want to know before your first visit</h2>
          <p>
            Can't find your answer? <Link to="/contact">Get in touch</Link> —
            we're happy to help.
          </p>
          <img src={photo} alt="A mother and daughter in matching hijabs" loading="lazy" />
        </Reveal>

        <div className="faq__list">
          {faqs.map((f, i) => (
            <Reveal as="details" key={f.q} className="faq__item" delay={i * 0.03} open={i === 0}>
              <summary>
                {f.q}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
