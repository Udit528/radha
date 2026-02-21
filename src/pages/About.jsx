import PageHeader from "../components/PageHeader";
import { OWNER, SOCIALS } from "../data/socials";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="section-space about-page">
      <div className="container">
        <PageHeader
          title="About Me"
          subtitle="A professional story of purpose, resilience, and impact in Business & Economics."
        />

        <div className="row g-4 align-items-stretch">
          {/* LEFT: Profile Card */}
          <div className="col-lg-5">
            <div className="card-3d p-4 about-card h-100">
              <div className="thumb about-thumb">
                <img
                  src="/images/Rekha.jpg"
                  alt="Rekha Yadav"
                  className="profile-image about-image"
                />
              </div>

              <div className="mt-3">
                <div className="fw-bold fs-5">{OWNER.name}</div>
                <div className="text-muted">{OWNER.title}</div>
                <div className="text-muted small mt-1">{OWNER.location}</div>
              </div>

              <div className="divider my-3"></div>

              {/* Quick highlights */}
              <div className="row g-2">
                <div className="col-12">
                  <div className="mini-kpi">
                    <span className="mini-kpi-label">Core Focus</span>
                    <span className="mini-kpi-value">Financial Awareness & Economic Thinking</span>
                  </div>
                </div>
                <div className="col-12">
                  <div className="mini-kpi">
                    <span className="mini-kpi-label">Book</span>
                    <span className="mini-kpi-value">How Money Shapes Life</span>
                  </div>
                </div>
                <div className="col-12">
                  <div className="mini-kpi">
                    <span className="mini-kpi-label">Engagement</span>
                    <span className="mini-kpi-value">Lectures • Speaking • Consulting</span>
                  </div>
                </div>
              </div>

              <div className="divider my-3"></div>

              {/* Buttons */}
              <div className="d-flex gap-2 flex-wrap">
                <Link to="/appointment" className="btn btn-warning btn-glow rounded-pill px-4">
                  Book Appointment
                </Link>
                <a
                  className="btn btn-outline-dark rounded-pill px-4"
                  href={SOCIALS.youtubeChannel}
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube
                </a>
              </div>

              <div className="text-muted small mt-3">
                For official invitations, collaborations, workshops, and speaking engagements.
              </div>
            </div>
          </div>

          {/* RIGHT: Story */}
          <div className="col-lg-7">
            <div className="card-3d p-4 p-md-5 about-card h-100">
              <h3 className="fw-bold mb-3 section-title">Who I Am</h3>
              <p className="text-muted section-text">
                I am a Business and Economics professional, Lecturer, and Author dedicated to
                strengthening financial awareness and responsible economic thinking. With academic
                foundations in Business Administration and Economics—supported by hands-on experience
                in banking, administration, and higher education—I bring both research depth and
                real-world perspective into every engagement.
              </p>
              <p className="text-muted section-text">
                My mission is to empower individuals—especially students and young professionals—to
                build financial discipline, strategic decision-making, and long-term economic clarity.
                Through teaching, research, and digital platforms, I simplify complex concepts into
                practical lessons that help people grow with confidence and purpose.
              </p>

              <div className="divider my-4"></div>

              <h4 className="fw-bold mt-1 section-title">My Struggle</h4>
              <p className="text-muted section-text">
                My journey was shaped by responsibility, self-discipline, and continuous learning.
                Managing academic commitments while building professional experience demanded
                resilience, consistency, and focus. There were moments of doubt and pressure, but I
                chose progress over comfort—and learning over excuses.
              </p>
              <p className="text-muted section-text">
                Working across institutions taught me adaptability, leadership under deadlines, and
                the importance of ethical decision-making. Those experiences formed the foundation of
                the professional identity I carry today.
              </p>

              <h4 className="fw-bold mt-4 section-title">My Success</h4>
              <p className="text-muted section-text">
                Success, for me, is measured by impact. From contributing to academic research on
                Nepalese commercial banks to teaching Accounting and Economics at higher secondary
                level, my work has consistently focused on clarity, confidence, and results.
              </p>
              <p className="text-muted section-text">
                As the author of <span className="fw-semibold">“How Money Shapes Life”</span>, I extend
                financial awareness beyond classrooms—helping people understand how money decisions
                influence character, opportunities, and long-term success. Today, I continue to grow
                as an educator, researcher, and speaker committed to building economically aware and
                strategically empowered communities.
              </p>

              {/* Values */}
              <div className="row g-3 mt-3">
                <div className="col-md-4">
                  <div className="kpi kpi-pro">
                    <div className="small-cap">Value</div>
                    <div className="fw-bold">Integrity</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="kpi kpi-pro">
                    <div className="small-cap">Value</div>
                    <div className="fw-bold">Strategic Thinking</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="kpi kpi-pro">
                    <div className="small-cap">Value</div>
                    <div className="fw-bold">Economic Empowerment</div>
                  </div>
                </div>
              </div>

              <div className="d-flex gap-2 flex-wrap mt-4">
                <Link to="/appointment" className="btn btn-warning btn-glow rounded-pill px-4">
                  Book Appointment
                </Link>
                <Link to="/achievements" className="btn btn-outline-dark rounded-pill px-4">
                  View Achievements
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
