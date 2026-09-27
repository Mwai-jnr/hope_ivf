import {
  Clock,
  Eye,
  FileText,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  MessageSquareText,
  Share2,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";

// Lets data files refer to icons by name.
const icons = {
  Clock,
  Eye,
  FileText,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  MessageSquareText,
  Share2,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Target,
  Users,
};

export default function Icon({ name, size = 24, ...props }) {
  const Component = icons[name];
  return Component ? <Component size={size} aria-hidden="true" {...props} /> : null;
}
