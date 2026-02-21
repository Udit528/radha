import { Link } from "react-router-dom";
import { useEffect } from "react";
import useTikTokLazyEmbed from "../hooks/useTikTokLazyEmbed";
import { OWNER, SOCIALS, FEATURED_YOUTUBE_IDS,FEATURED_TIKTOK_IDS} from "../data/socials";


export default function Home() {
const tiktokUsername = SOCIALS.tiktokProfile.split("@")[1]?.replace("/", "");
const { ref: tiktokSectionRef, ready: tiktokReady } = useTikTokLazyEmbed({ rootMargin: "400px" });

// IMPORTANT: when ready becomes true, force re-scan
useEffect(() => {
  if (tiktokReady) {
    setTimeout(() => window.tiktokEmbed?.load?.(), 200);
  }
}, [tiktokReady]);

  return (
    <>
      {/* HERO BANNER (Clean: only intro + image) */}
      <section className="hero-banner">
        <div className="hero-overlay">
          <div className="container px-3 px-lg-4">
            <div className="row align-items-center g-4">
              {/* LEFT CONTENT */}
              <div className="col-lg-7 py-5">
                <span className="badge bg-warning text-dark rounded-pill px-3 py-2 mb-3">
                  {OWNER.title} 
                </span>
                <h1 className="display-2 fw-bold text-white mb-3 hero-title">
                  Hi, I’m{" "}
                  <span className="text-warning">{OWNER.name}</span>
                </h1>

                <p className="lead text-white-50 hero-description">
                  I am <span className="text-warning fw-semibold">an Entrepreneur,a Creator, an Author, and a Lecturer </span> 
                  dedicated to empowering individuals through business strategy, economic awareness, 
                  and practical real-life lessons.
                </p>

                <p className="text-white-50 hero-description mt-3">
                  With a strong academic foundation in Business and Economics, I combine research,
                  leadership, and real-world experience to inspire growth, financial discipline,
                  and entrepreneurial thinking.
                </p>

                <p className="text-white-50 hero-description mt-3">
                  Through YouTube and TikTok, I share insights on mindset transformation,
                  financial literacy, leadership development, and personal growth —
                  helping the next generation build confidence, clarity, and success.
                </p>

              </div>


              {/* RIGHT IMAGE */}
            <div className="col-lg-5 d-flex justify-content-center justify-content-lg-end align-items-end hero-image-wrapper">
              <img
                src="/images/hero-model.png"
                alt="Hero"
                className="hero-image"
                loading="lazy"
              />
            </div>
            </div>

           {/* FEATURE CARDS */}
            <div className="row g-4 hero-features">
              <div className="col-12 col-md-4">
                <FeatureCard
                  icon="🏆"
                  title="Professional Achievements"
                  text="Explore my academic journey, research contributions, leadership experience, and professional milestones across business, economics, and higher education."
                  link="/achievements"
                />
              </div>

              <div className="col-12 col-md-4">
                <FeatureCard
                  icon="📘"
                  title="How Money Shapes Life"
                  text="Explore my book on financial awareness, economic decision-making, money psychology, and the lasting impact of financial discipline in life."
                  link="/book"
                />
              </div>

              <div className="col-12 col-md-4">
                <FeatureCard
                  icon="🎥"
                  title="Media & Insights"
                  text="Explore my lectures, business insights, financial education content, and leadership perspectives shared through digital platforms."
                  link="/media"
                />
              </div>
            </div>
            </div>
            </div>
      </section>

{/* NEW SECTION: Professional Engagement & Contact */}
<section className="py-5 bg-white hero-actions">
  <div className="container">
    <div className="row g-4 align-items-stretch">

      {/* LEFT SIDE: Engagement + Expertise */}
      <div className="col-lg-7">
        <div className="card-3d p-4 p-md-5 h-100">

          {/* OPTIONAL: Add these classes for better TED-like spacing (no layout change required) */}
          <h3 className="fw-bold mb-2">Professional Engagement</h3>
          <p className="text-muted mb-4 hero-actions-lead">
            Available for academic lectures, keynote speaking, business consulting,
            financial awareness programs, research collaborations, and media interviews.
          </p>
          {/* CTA Buttons */}
          <div className="d-flex gap-3 flex-wrap mb-4">
            <Link
              to="/appointment"
              className="btn btn-warning text-uppercase rounded-pill px-4 py-3 fw-semibold btn-glow"
            >
              Schedule Appointment
            </Link>

            <Link
              to="/about"
              className="btn btn-outline-dark text-uppercase rounded-pill px-4 py-3 fw-semibold"
            >
              Professional Profile
            </Link>

            <a
              href={SOCIALS.youtubeChannel}
              target="_blank"
              rel="noreferrer"
              className="btn btn-danger text-uppercase rounded-pill px-4 py-3 fw-semibold"
            >
              <i className="bi bi-youtube me-2"></i>Educational Channel
            </a>
          </div>

          {/* Expertise Highlights */}
          <div className="row g-3">

            <div className="col-sm-6 col-lg-4">
              <div className="kpi-card kpi-3d">
                <div className="small-cap">Specialization</div>
                <div className="fw-bold">Business & Economics</div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-4">
              <div className="kpi-card kpi-3d">
                <div className="small-cap">Expertise</div>
                <div className="fw-bold">Financial Awareness</div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-4">
              <div className="kpi-card kpi-3d">
                <div className="small-cap">Role</div>
                <div className="fw-bold">Lecturer & Author</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Executive Contact */}
      <div className="col-lg-5">
        <div className="contact-float card-3d p-4 p-md-4 h-100">

          <div className="d-flex align-items-center justify-content-between mb-2">
            <h5 className="fw-bold mb-0 text-dark">Executive Contact</h5>
            <span className="badge text-bg-dark rounded-pill">Official</span>
          </div>

          <p className="text-muted mb-3">
            For institutional collaborations, speaking invitations, research discussions,
            workshops, consulting engagements, or strategic partnerships.
          </p>
          <Link
            className="btn btn-outline-dark w-100 rounded-pill"
            to="/appointment"
          >
            <i className="bi bi-calendar2-check me-2"></i>Schedule Meeting
          </Link>

          <div className="contact-mini mt-3">
            <div className="mini-pill">
              <i className="bi bi-award me-2"></i>Academic Speaker
            </div>
            <div className="mini-pill">
              <i className="bi bi-book me-2"></i>Published Author
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

   {/* ABOUT PREVIEW – Executive Version */}
    <section className="py-5 bg-white about-preview">
      <div className="container">

        {/* Intro Line */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">From Struggle to Success</h2>
          <p className="text-muted about-preview-lead mx-auto">
            I am a Business and Economics professional, Lecturer, and Author dedicated to
            advancing financial awareness and responsible economic thinking.
          </p>
        </div>

        <div className="row g-4">

          {/* LEFT: Struggle */}
          <div className="col-lg-6">
            <div className="card-3d p-4 h-100 about-preview-card">
              <h4 className="fw-bold mb-3">My Struggle</h4>
              <p className="text-muted mb-0">
                My journey was shaped by discipline, responsibility, and continuous learning.
                Balancing academic excellence with professional growth demanded resilience
                and consistency. Through challenges and pressure, I chose persistence,
                self-development, and ethical leadership over comfort.
              </p>
            </div>
          </div>

          {/* RIGHT: Success */}
          <div className="col-lg-6">
            <div className="card-3d p-4 h-100 about-preview-card">
              <h4 className="fw-bold mb-3">My Success</h4>
              <p className="text-muted mb-0">
                From contributing to academic research on Nepalese commercial banks to
                teaching Accounting and Economics, my work focuses on clarity and impact.
                As the author of <span className="fw-semibold">“How Money Shapes Life”</span>,
                I extend financial awareness beyond classrooms to empower individuals
                toward long-term economic growth.
              </p>
            </div>
          </div>

        </div>

        <div className="text-center mt-5">
          <Link to="/about" className="btn btn-outline-dark rounded-pill px-4 py-2">
            Read Full Story
          </Link>
        </div>

      </div>
    </section>

 {/* FEATURED YOUTUBE VIDEOS — Executive / Professional */}
<section className="py-5 featured-media">
  <div className="container">
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
      <div>
        <h2 className="fw-bold mb-1">Featured Talks & Insights</h2>
        <p className="text-muted mb-0">
          Selected videos on financial awareness, business strategy, mindset growth, and lectures.
        </p>
      </div>

      <div className="d-flex gap-2 flex-wrap">
        <a
          className="btn btn-danger rounded-pill px-4 featured-btn"
          href={SOCIALS.youtubeChannel}
          target="_blank"
          rel="noreferrer"
        >
          <i className="bi bi-youtube me-2"></i>Watch on YouTube
        </a>

        <a
          className="btn btn-outline-dark rounded-pill px-4 featured-btn"
          href={SOCIALS.tiktokProfile}
          target="_blank"
          rel="noreferrer"
        >
          <i className="bi bi-tiktok me-2"></i>Follow on TikTok
        </a>
      </div>
    </div>

    <div className="row g-4">
      {FEATURED_YOUTUBE_IDS.map((id) => (
        <div className="col-lg-6" key={id}>
          <div className="card-3d featured-card h-100">
            <div className="ratio ratio-16x9 rounded-4 overflow-hidden featured-frame">
              <iframe
                src={`https://www.youtube.com/embed/${id}`}
                title="Featured YouTube video"
                allowFullScreen
              />
            </div>

            <div className="p-4 d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-bold">Featured Session</div>
                <div className="text-muted small">Business • Economics • Financial Awareness</div>
              </div>

              <Link
                to="/media"
                className="btn btn-outline-dark btn-sm rounded-pill px-3"
              >
                View Library
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* TIKTOK PREMIUM SECTION */}
      <section ref={tiktokSectionRef} className="py-5 tiktok-premium">
        <div className="container">
          <div className="tiktok-wrap card-3d p-4 p-md-5">

            {/* TOP PROMO CONTENT */}
            <div className="text-center mb-5">
              <span className="tiktok-badge">Daily Insights</span>
              <h2 className="fw-bold mt-2 mb-2">Join Me on TikTok</h2>

              <p className="text-muted mb-4 tiktok-lead mx-auto">
                Short, practical videos on financial awareness, business mindset,
                leadership, and personal growth — designed for students and young professionals.
              </p>

              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <a
                  className="btn btn-warning btn-glow rounded-pill px-4 py-2 fw-semibold"
                  href={SOCIALS.tiktokProfile}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-tiktok me-2"></i>Follow on TikTok
                </a>

                <Link
                  to="/media"
                  className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold"
                >
                  View Media Library
                </Link>
              </div>
            </div>

            {/* FEATURED TIKTOK VIDEOS GRID */}
            <div className="row g-4">
              {FEATURED_TIKTOK_IDS.map((id) => (
                <div className="col-lg-6" key={id}>
                  <div className="card-3d featured-card h-100">
                 <div className="tiktok-frame rounded-4 overflow-hidden">
                  {!tiktokReady ? (
                    <div className="tiktok-skeleton" />
                  ) : (
                    <blockquote
                      className="tiktok-embed"
                      cite={`https://www.tiktok.com/@${tiktokUsername}/video/${id}`}
                      data-video-id={id}
                      style={{ maxWidth: "100%", minWidth: "325px" }}
                    >
                      <section></section>
                    </blockquote>
                  )}
                </div>


                    <div className="p-4 d-flex justify-content-between align-items-center">
                      <div>
                        <div className="fw-bold">Featured TikTok</div>
                        <div className="text-muted small">Short • Practical • Financial Awareness</div>
                      </div>

                      <a
                        href={SOCIALS.tiktokProfile}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline-dark btn-sm rounded-pill px-3"
                      >
                        View Profile
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    </>
  );
}

function FeatureCard({ icon, title, text, link }) {
  return (
    <div className="feature-card-pro h-100">
      <div className="d-flex gap-3 align-items-start">
        <div className="feature-icon-pro">{icon}</div>

        <div className="flex-grow-1">
          <h5 className="mb-1 fw-bold">{title}</h5>
          <p className="mb-3 text-muted">{text}</p>

          <Link to={link} className="btn btn-sm btn-outline-dark rounded-pill px-3">
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}
