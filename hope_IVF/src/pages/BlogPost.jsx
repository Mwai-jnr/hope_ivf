import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, Link as LinkIcon } from "lucide-react";
import { formatDate, getPost, posts, readingTime, slugify } from "../data/posts";
import { doctor } from "../data/site";
import PostCover from "../components/PostCover";
import PostCard from "../components/PostCard";
import { WhatsAppIcon } from "../components/BrandIcons";
import Logo from "../components/Logo";
import useDocumentTitle from "../hooks/useDocumentTitle";
import doctorPhoto from "../assets/clinic/office.jpg";

function useActiveHeading(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function ShareButtons({ title }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; nothing else to do.
    }
  };

  return (
    <div className="share">
      <span>Share</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noreferrer"
        className="icon-btn"
        aria-label="Share on WhatsApp"
      >
        <WhatsAppIcon size={18} />
      </a>
      <button type="button" className="icon-btn" onClick={copy} aria-label="Copy link">
        {copied ? <Check size={18} /> : <LinkIcon size={18} />}
      </button>
      {copied && <span className="share__copied">Link copied</span>}
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  useDocumentTitle(post ? post.title : "Article not found");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  if (!post) {
    return (
      <section className="container page-header">
        <h1>Article not found</h1>
        <p>This article may have moved.</p>
        <Link to="/blog" className="btn btn--primary" style={{ marginTop: 24 }}>
          Browse all articles
        </Link>
      </section>
    );
  }

  const related = [
    ...posts.filter((p) => p.slug !== slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== slug && p.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      <motion.div className="read-progress" style={{ scaleX: progress }} />

      <article>
        <header className="article-head container">
          <Link to="/blog" className="text-link">
            <ArrowLeft size={16} /> All articles
          </Link>
          <span className="chip">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="article-lead">{post.excerpt}</p>
          <div className="byline">
            <span className="byline__mark">
              <Logo variant="mark" alt="" />
            </span>
            <div>
              <strong>{post.author}</strong>
              <span>
                {formatDate(post.date)} · {readingTime(post)} min read
              </span>
            </div>
            {post.reviewer && (
              <span className="reviewed">
                <BadgeCheck size={16} aria-hidden="true" /> Medically reviewed by {post.reviewer}
              </span>
            )}
          </div>
        </header>

        <div className="container">
          <PostCover category={post.category} image={post.cover} large />
        </div>

        <div className="container article-layout">
          <aside className={`toc ${post.headings.length ? "" : "toc--empty"}`} aria-label="On this page">
            <Toc headings={post.headings} />
            <ShareButtons title={post.title} />
          </aside>

          <div className="prose">
            <div className="prose__body" dangerouslySetInnerHTML={{ __html: post.html }} />

            <p className="disclaimer">
              This article is for general information and isn't a substitute for
              personal medical advice. Please speak to a specialist about your
              own situation.
            </p>

            <div className="article-foot">
              <ShareButtons title={post.title} />
            </div>

            <div className="doctor-cta">
              <img src={doctorPhoto} alt={doctor.name} />
              <div>
                <span className="eyebrow">Have questions?</span>
                <h3>Talk to {doctor.name}</h3>
                <p>
                  {doctor.specialty} with {doctor.experience} of experience in
                  fertility care.
                </p>
                <div className="doctor-cta__actions">
                  <Link to="/contact" className="btn btn--primary btn--sm">
                    Book a consultation
                  </Link>
                  <Link to="/doctors" className="text-link">
                    View profile <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section related">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Keep reading</span>
            <h2>Related articles</h2>
          </div>
          <div className="grid grid--3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Toc({ headings }) {
  const key = headings.join("|");
  const ids = useMemo(() => key.split("|").map(slugify), [key]);
  const active = useActiveHeading(ids);
  return (
    <nav className="toc__nav">
      <span className="toc__label">On this page</span>
      <ol>
        {headings.map((h, i) => (
          <li key={h}>
            <a href={`#${ids[i]}`} className={active === ids[i] ? "active" : ""}>
              {h}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
