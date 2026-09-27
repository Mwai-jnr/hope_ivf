import Reveal from "./Reveal";

export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="page-header">
      <Reveal className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </Reveal>
    </header>
  );
}
