// ✅ Media.jsx (UPDATED: TikTok loads fast + YouTube lazy loaded)

import PageHeader from "../components/PageHeader";
import { useEffect } from "react";
import useTikTokLazyEmbed from "../hooks/useTikTokLazyEmbed";
import { SOCIALS, FEATURED_YOUTUBE_IDS, FEATURED_TIKTOK_IDS } from "../data/socials";

export default function Media() {
  const tiktokUsername = SOCIALS.tiktokProfile.split("@")[1]?.replace("/", "");

  // ✅ Big rootMargin so TikTok script loads immediately on this page
  const { ref: tiktokSectionRef, ready: tiktokReady } = useTikTokLazyEmbed({
    rootMargin: "2000px",
  });

  // ✅ When ready, re-scan embeds (helps after React renders)
  useEffect(() => {
    if (tiktokReady) {
      const t = setTimeout(() => window.tiktokEmbed?.load?.(), 200);
      return () => clearTimeout(t);
    }
  }, [tiktokReady]);

  return (
    <section className="section-space">
      <div className="container">
        <PageHeader
          title="Media"
          subtitle="YouTube videos + TikTok featured clips — displayed professionally."
        />

        <div className="d-flex justify-content-center gap-2 flex-wrap mb-4">
          <a
            className="btn btn-danger btn-glow"
            href={SOCIALS.youtubeChannel}
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-youtube me-2"></i>YouTube Channel
          </a>

          <a
            className="btn btn-dark btn-glow"
            href={SOCIALS.tiktokProfile}
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-tiktok me-2"></i>TikTok Profile
          </a>
        </div>

        {/* ✅ TikTok preload trigger (loads script early, even before the TikTok grid) */}
        <div ref={tiktokSectionRef} style={{ height: 1 }} />

        {/* ✅ YOUTUBE GRID (lazy iframes) */}
        <div className="row g-4">
          {FEATURED_YOUTUBE_IDS.map((id) => (
            <div className="col-lg-6" key={id}>
              <div className="card-3d h-100">
                <div className="ratio ratio-16x9 rounded-4 overflow-hidden">
                  <iframe
                    loading="lazy" // ✅ important: reduces initial page load
                    src={`https://www.youtube.com/embed/${id}`}
                    title="YouTube video"
                    allowFullScreen
                  />
                </div>

                <div className="p-4 d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-bold">YouTube Video</div>
                    <div className="text-muted small">Talks • Insights • Lectures</div>
                  </div>
                  <a
                    className="btn btn-outline-dark btn-sm"
                    href={SOCIALS.youtubeChannel}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ TIKTOK GRID */}
        <div className="row g-4 mt-2">
          {FEATURED_TIKTOK_IDS.map((id) => (
            <div className="col-lg-6" key={id}>
              <div className="card-3d h-100">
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
                    <div className="fw-bold">TikTok Clip</div>
                    <div className="text-muted small">Short • Practical • Growth</div>
                  </div>
                  <a
                    className="btn btn-outline-dark btn-sm"
                    href={SOCIALS.tiktokProfile}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* ✅ CTA CARD */}
          <div className="col-12">
            <div className="card-3d p-4 p-md-5 text-center">
              <i className="bi bi-tiktok display-6"></i>
              <h4 className="fw-bold mt-2">More on TikTok</h4>
              <p className="text-muted mb-3">
                Short-form content: mindset, growth, entrepreneurship, and real-life lessons.
              </p>
              <a
                className="btn btn-dark btn-glow"
                href={SOCIALS.tiktokProfile}
                target="_blank"
                rel="noreferrer"
              >
                Visit TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}