import { useState } from "react";
import { categories, posts } from "../data/posts";
import PageHeader from "../components/PageHeader";
import PostCard from "../components/PostCard";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import useDocumentTitle from "../hooks/useDocumentTitle";

const byNewest = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export default function Blog() {
  useDocumentTitle("Fertility Journal");
  const [category, setCategory] = useState("All");

  const featured = byNewest.find((p) => p.featured) ?? byNewest[0];
  const showFeatured = category === "All";
  const list = byNewest.filter(
    (p) => (category === "All" || p.category === category) && !(showFeatured && p === featured)
  );

  return (
    <>
      <PageHeader eyebrow="The Hope Journal" title="Insights for your fertility journey">
        Clear, compassionate guidance on fertility, treatment and women's health
        from the team at Hope IVF.
      </PageHeader>

      <div className="container">
        {showFeatured && (
          <Reveal>
            <PostCard post={featured} featured />
          </Reveal>
        )}

        <div className="filters" role="group" aria-label="Filter articles by topic">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter ${category === c ? "filter--active" : ""}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid--3">
          {list.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.06}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>

        {list.length === 0 && (
          <p className="muted" style={{ textAlign: "center", padding: "40px 0" }}>
            No articles in this topic yet — check back soon.
          </p>
        )}
      </div>

      <CtaBand />
    </>
  );
}
