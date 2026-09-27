import { Link } from "react-router-dom";
import { commitments, whyIntro } from "../data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container why">
        <Reveal className="section-head">
          <span className="eyebrow">Why choose us</span>
          <h2>What you can expect from us</h2>
          <p>{whyIntro}</p>
          <Link to="/doctors" className="btn btn--ghost">
            Meet Dr. Zahra
          </Link>
        </Reveal>

        <div className="why__list">
          {commitments.map((item, i) => (
            <Reveal key={item.title} className="card" delay={i * 0.05}>
              <span className="icon-badge">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
