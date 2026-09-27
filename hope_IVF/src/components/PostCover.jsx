import { Compass, FlaskConical, HeartPulse, Users } from "lucide-react";

const themes = {
  "IVF & IUI": { icon: FlaskConical, className: "cover--ivf" },
  "Male Fertility": { icon: Users, className: "cover--male" },
  "Women's Health": { icon: HeartPulse, className: "cover--women" },
  Guides: { icon: Compass, className: "cover--guides" },
};

// Illustrated cover generated from the post's category, so articles don't depend on stock photos.
export default function PostCover({ category, image, large = false }) {
  if (image) {
    return (
      <div className={`cover cover--photo ${large ? "cover--large" : ""}`}>
        <img src={image} alt="" loading="lazy" />
      </div>
    );
  }

  const { icon: IconComponent, className } = themes[category] ?? themes.Guides;
  return (
    <div className={`cover ${className} ${large ? "cover--large" : ""}`} aria-hidden="true">
      <span className="cover__arc" />
      <span className="cover__arc cover__arc--inner" />
      <svg className="cover__sparkle" viewBox="0 0 24 24">
        <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
      </svg>
      <span className="cover__icon">
        <IconComponent size={large ? 44 : 30} strokeWidth={1.5} />
      </span>
    </div>
  );
}
