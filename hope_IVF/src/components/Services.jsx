import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { services } from "../data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Our services</span>
          <h2>Fertility care for every stage of your journey</h2>
          <p>
            Treatments and diagnostics delivered by experienced specialists,
            with expertise and empathy.
          </p>
        </Reveal>

        <div className="grid grid--3">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.06}>
              <Link
                to={`/services#${service.id}`}
                className="card card--hover service-card"
                style={{ height: "100%" }}
              >
                <span className="icon-badge">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.short}</h3>
                <p>{service.desc}</p>
                <span className="text-link">
                  Learn more <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={services.length * 0.06}>
            <Link
              to="/contact"
              className="card card--hover service-card service-card--cta"
              style={{ height: "100%" }}
            >
              <span className="icon-badge">
                <CalendarCheck aria-hidden="true" />
              </span>
              <h3>Not sure where to start?</h3>
              <p>
                Book a consultation and our team will help you understand
                your options.
              </p>
              <span className="text-link">
                Book a consultation <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
