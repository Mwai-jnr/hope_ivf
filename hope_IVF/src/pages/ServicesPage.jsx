import { Check } from "lucide-react";
import { ivfCandidates, moreTreatments, services, servicesIntro } from "../data/site";
import treatmentRoom from "../assets/clinic/treatment-room.jpg";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Our services" title="Care for every stage of your journey">
        {servicesIntro}
      </PageHeader>

      <section className="container" style={{ display: "grid", gap: 20 }}>
        {services.map((s) => (
          <Reveal as="article" key={s.id} id={s.id} className="card service-detail">
            <span className="icon-badge">
              <Icon name={s.icon} />
            </span>
            <div>
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
              <ul>
                {s.points.map((point) => (
                  <li key={point}>
                    <Check size={16} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="more">
            <Reveal className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Specialised care</span>
              <h2>More treatments &amp; procedures</h2>
              <p>
                Advanced techniques from our IVF laboratory and embryology team,
                for when your care calls for more.
              </p>
              <img
                src={treatmentRoom}
                alt="A treatment room at Hope IVF Centre"
                className="more__photo"
                loading="lazy"
              />
            </Reveal>
            <div className="more__list">
              {moreTreatments.map((t, i) => (
                <Reveal key={t.title} className="more__item" delay={i * 0.04}>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal className="card ivf-box">
            <div>
              <span className="eyebrow">Understanding IVF</span>
              <h2>What is IVF?</h2>
              <p className="muted">
                IVF is a fertility treatment where an egg is fertilized by sperm
                outside the body and then placed in the uterus to achieve
                pregnancy.
              </p>
            </div>
            <div>
              <h3>Who can benefit?</h3>
              <ul className="checklist checklist--cols">
                {ivfCandidates.map((item) => (
                  <li key={item}>
                    <span className="tick">
                      <Check size={14} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
