import { stats } from "../data/site";

const items = [...stats, { number: "3", label: "Languages: English, Arabic, Swahili" }];

export default function TrustBar() {
  return (
    <section className="trustbar" aria-label="Hope IVF at a glance">
      <div className="container trustbar__inner">
        {items.map((s) => (
          <p key={s.label}>
            <strong>{s.number}</strong>
            <span>{s.label}</span>
          </p>
        ))}
      </div>
    </section>
  );
}
