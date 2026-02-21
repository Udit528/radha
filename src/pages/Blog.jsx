// src/pages/Blog.jsx
import PageHeader from "../components/PageHeader";
import { posts } from "../data/posts";
import { Link } from "react-router-dom";

function calcReadingTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220)); // 220 wpm average
  return `${minutes} min read`;
}

function uniqueTags(list) {
  const set = new Set();
  list.forEach((p) => (p.tags || []).forEach((t) => set.add(t)));
  return ["All", ...Array.from(set)];
}

export default function Blog() {
  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const otherPosts = posts.filter((p) => p.slug !== featuredPost?.slug);

  const tags = uniqueTags(posts);

  return (
    <section className="section-space blog-page">
      <div className="container">
        <PageHeader
          title="Blog"
          subtitle="Business & Economics insights — financial awareness, mindset, leadership, and practical life lessons."
        />

        {/* Intro + Filter (Premium) */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card-3d p-4 p-md-5 blog-intro">
              <h3 className="fw-bold mb-2">Ideas that build clarity and confidence</h3>
              <p className="text-muted mb-3">
                I write to simplify financial and economic concepts into decisions you can apply.
                These articles reflect my academic journey in Business & Economics, my teaching experience,
                and the message from <span className="fw-semibold">“How Money Shapes Life”</span>.
              </p>

              {/* Visual tag chips (display only; optional filtering later) */}
              <div className="d-flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span className="badge blog-tag rounded-pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="row justify-content-center mt-4">
            <div className="col-lg-10">
              <div className="card-3d p-4 p-md-5 blog-featured">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
                  <div>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                      <span className="badge blog-badge rounded-pill">Featured</span>
                      <span className="text-muted small">{featuredPost.date}</span>
                      <span className="text-muted small">•</span>
                      <span className="text-muted small">{calcReadingTime(featuredPost.content)}</span>
                    </div>

                    <h3 className="fw-bold mb-2">{featuredPost.title}</h3>
                    <p className="text-muted mb-3">{featuredPost.excerpt}</p>

                    <div className="d-flex flex-wrap gap-2">
                      {(featuredPost.tags || []).map((t) => (
                        <span className="badge blog-tag rounded-pill" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className="btn btn-warning btn-glow rounded-pill px-4"
                    >
                      Read Featured
                    </Link>

                    <Link to="/appointment" className="btn btn-outline-dark rounded-pill px-4">
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Posts Grid */}
        <div className="row g-4 mt-1">
          {otherPosts.map((p) => (
            <div className="col-md-6 col-lg-4" key={p.slug}>
              <article className="card-3d h-100 blog-card">
                <div className="p-4 d-flex flex-column h-100">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <div className="small text-muted">{p.date}</div>
                    <div className="small text-muted">{calcReadingTime(p.content)}</div>
                  </div>

                  <h5 className="fw-bold mb-2 blog-title">{p.title}</h5>
                  <p className="text-muted flex-grow-1">{p.excerpt}</p>

                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {(p.tags || []).slice(0, 3).map((t) => (
                      <span className="badge blog-tag rounded-pill" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <Link to={`/blog/${p.slug}`} className="btn btn-outline-dark rounded-pill px-4">
                      Read Article
                    </Link>

                    <Link to="/appointment" className="btn btn-warning btn-glow rounded-pill px-4">
                      Book
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
