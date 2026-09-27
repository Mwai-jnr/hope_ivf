import { Link } from "react-router-dom";
import { ArrowRight, Award, Check, GraduationCap, Languages, Stethoscope } from "lucide-react";
import { doctor } from "../data/site";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import doctorPhoto from "../assets/clinic/office.jpg";

function ListCard({ icon: IconComponent, title, items, delay }) {
  return (
    <Reveal className="card" delay={delay}>
      <span className="icon-badge">
        <IconComponent aria-hidden="true" />
      </span>
      <h3>{title}</h3>
      <ul className="checklist" style={{ marginTop: 12 }}>
        {items.map((item) => (
          <li key={item}>
            <span className="tick">
              <Check size={14} aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Doctors() {
  return (
    <>
      <PageHeader eyebrow="Our doctor" title="Meet your fertility specialist" />

      <section className="container">
        <Reveal as="article" className="card doctor-profile">
          <img
            src={doctorPhoto}
            alt={`${doctor.name} in her consultation room at Hope IVF Centre`}
            className="doctor-photo"
          />
          <div>
            <h2>{doctor.name}</h2>
            <p className="role">{doctor.specialty}</p>
            <dl className="doctor-meta">
              <div>
                <dt>Experience</dt>
                <dd>{doctor.experience}</dd>
              </div>
              <div>
                <dt>
                  <Languages size={14} aria-hidden="true" /> Languages
                </dt>
                <dd>{doctor.languages.join(" · ")}</dd>
              </div>
            </dl>
            <p>{doctor.summary}</p>
            <Link to="/contact" className="btn btn--primary">
              Book with {doctor.shortName} <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="container grid grid--3" style={{ marginTop: 24, alignItems: "start" }}>
        <ListCard icon={Stethoscope} title="Core specializations" items={doctor.specializations} delay={0} />
        <ListCard icon={GraduationCap} title="Medical credentials" items={doctor.credentials} delay={0.06} />
        <ListCard icon={Award} title="Professional achievements" items={doctor.achievements} delay={0.12} />
      </section>

      <CtaBand />
    </>
  );
}
