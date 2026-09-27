import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { formatDate, readingTime } from "../data/posts";
import PostCover from "./PostCover";

export default function PostCard({ post, featured = false }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`post-card ${featured ? "post-card--featured" : ""}`}
    >
      <PostCover category={post.category} image={post.cover} large={featured} />
      <div className="post-card__body">
        <div className="post-meta">
          <span className="chip">{post.category}</span>
          <span>{formatDate(post.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{readingTime(post)} min read</span>
        </div>
        {featured ? <h2>{post.title}</h2> : <h3>{post.title}</h3>}
        <p>{post.excerpt}</p>
        <span className="text-link">
          Read article <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
}
