import { steps } from "../data/site";
import Reveal from "./Reveal";
import journeyPhoto from "../assets/photos/mother-baby-hijab.jpg";

export default function Journey() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="journey__head">
          <Reveal className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Your path to parenthood, one step at a time</h2>
            <p>
              From your first conversation to life with your growing family,
              you'll always know what comes next — and you'll never walk it alone.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <img src={journeyPhoto} alt="A mother in hijab holding her baby" className="journey__photo" loading="lazy" />
          </Reveal>
        </div>

        <ol className="steps">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} className="step" delay={i * 0.08}>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
