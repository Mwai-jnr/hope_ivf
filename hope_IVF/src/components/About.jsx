import Reveal from "./Reveal";
import couplePhoto from "../assets/photos/couple-somali.jpg";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <Reveal className="about__body">
          <div className="section-head">
            <span className="eyebrow">About us</span>
            <h2>World-class science. Deeply personal care.</h2>
          </div>
          <p>
            At Hope IVF Centre, we understand that the path to parenthood is one
            of the most deeply personal journeys a person can take. It is filled
            with anticipation, courage and, sometimes, uncertainty. We are here
            to walk every step of that journey with you.
          </p>
          <p>
            We combine world-class medical science with a deeply personal,
            faith-driven and compassionate approach. Our state-of-the-art
            laboratory and expert team are committed to the highest standards of
            care in a private, supportive environment — because behind every
            consultation, every procedure and every result, there is a heart
            full of hope.
          </p>
        </Reveal>

        <Reveal className="about__media" delay={0.1}>
          <img
            src={couplePhoto}
            alt="A husband and wife in traditional Somali dress"
            loading="lazy"
          />
          <blockquote className="about__quote">
            “Trusted hands, <em>caring hearts.</em>”
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
