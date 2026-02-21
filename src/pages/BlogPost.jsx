// src/pages/BlogPost.jsx
import PageHeader from "../components/PageHeader";
import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";

function calcReadingTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

function renderSimple(text) {
  const lines = text.trim().split("\n");
  const out = [];
  let list = [];

  const pushList = () => {
    if (list.length) {
      out.push(
        <ul className="text-muted blog-content-list" key={`ul-${out.length}`}>
          {list.map((li, idx) => (
            <li key={idx}>{li}</li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("- ")) {
      list.push(line.replace("- ", ""));
      continue;
    } else {
      pushList();
    }

    if (line.startsWith("# "))
      out.push(<h2 className="fw-bold mt-2 blog-h2" key={i}>{line.replace("# ", "")}</h2>);
    else if (line.startsWith("## "))
      out.push(<h4 className="fw-bold mt-4 blog-h4" key={i}>{line.replace("## ", "")}</h4>);
    else if (line.startsWith("### "))
      out.push(<h5 className="fw-bold mt-3 blog-h5" key={i}>{line.replace("### ", "")}</h5>);
    else if (line.trim() === "")
      out.push(<div className="my-2" key={i} />);
    else
      out.push(<p className="text-muted mb-3 blog-p" key={i}>{line}</p>);
  }

  pushList();
  return out;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="section-space blog-page">
        <div className="container">
          <PageHeader title="Post Not Found" subtitle="This blog post does not exist." />
          <Link to="/blog" className="btn btn-outline-dark rounded-pill px-4">
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = encodeURIComponent(post.title);

  return (
    <section className="section-space blog-page">
      <div className="container">
        <PageHeader title={post.title} subtitle={post.date} />

        <div className="row justify-content-center g-4">
          <div className="col-lg-9">
            <article className="card-3d p-4 p-md-5 blog-post-card">
              {/* Meta */}
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <span className="badge blog-badge rounded-pill">Business & Economics</span>
                  <span className="text-muted small">By Rekha Yadav</span>
                  <span className="text-muted small">•</span>
                  <span className="text-muted small">{calcReadingTime(post.content)}</span>
                </div>

                <div className="d-flex gap-2">
                  <a
                    className="btn btn-outline-dark btn-sm rounded-pill px-3"
                    target="_blank"
                    rel="noreferrer"
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  >
                    Share
                  </a>

                  <a
                    className="btn btn-outline-dark btn-sm rounded-pill px-3"
                    target="_blank"
                    rel="noreferrer"
                    href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                  >
                    Tweet
                  </a>
                </div>
              </div>

              {/* Tags */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                {(post.tags || []).map((t) => (
                  <span className="badge blog-tag rounded-pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="blog-note mb-4">
                Written to support financial awareness and responsible decision-making —
                aligned with the principles from <span className="fw-semibold">“How Money Shapes Life”</span>.
              </div>

              <div className="blog-content">{renderSimple(post.content)}</div>

              <div className="d-flex gap-2 mt-4 flex-wrap">
                <Link to="/blog" className="btn btn-outline-dark rounded-pill px-4">
                  ← Back to Blog
                </Link>
                <Link to="/appointment" className="btn btn-warning btn-glow rounded-pill px-4">
                  Book Appointment
                </Link>
                <Link to="/book" className="btn btn-outline-dark rounded-pill px-4">
                  Explore My Book
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
