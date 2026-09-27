import markColor from "../assets/logo-mark.png";
import markWhite from "../assets/logo-mark-white.png";
import fullColor from "../assets/logo-full.png";
import fullWhite from "../assets/logo-full-white.png";
import wordColor from "../assets/wordmark.png";
import wordWhite from "../assets/wordmark-white.png";

const variants = {
  mark: [markColor, markWhite],
  full: [fullColor, fullWhite],
  word: [wordColor, wordWhite],
};

// Renders both colourways; CSS shows the white one in dark mode.
export default function Logo({ variant = "full", className = "", alt = "" }) {
  const [light, dark] = variants[variant];
  return (
    <>
      <img src={light} alt={alt} className={`${className} logo--light`} />
      <img src={dark} alt={alt} className={`${className} logo--dark`} />
    </>
  );
}
