import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { posts } from "../data/posts";
import PostCard from "./PostCard";
import Reveal from "./Reveal";

const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

export default function BlogPreview() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">The Hope Journal</span>
            <h2>Guidance for your journey</h2>
          </div>
          <Link to="/blog" className="btn btn--ghost">
            All articles <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="grid grid--3">
          {latest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
