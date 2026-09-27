import { values } from "../data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Values() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container grid grid--3">
        {values.map((v, i) => (
          <Reveal key={v.title} className="card value-card" delay={i * 0.06}>
            <span className="icon-badge">
              <Icon name={v.icon} />
            </span>
            <span className="eyebrow">{v.title}</span>
            <h3>{v.heading}</h3>
            <p>{v.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
