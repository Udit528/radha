import PageHeader from "../components/PageHeader";
import { OWNER, SOCIALS } from "../data/socials";
import { Link } from "react-router-dom";

export default function Contact() {
  const template = `mailto:${OWNER.email}?subject=Collaboration%20Request&body=${encodeURIComponent(
`Hi ${OWNER.name},

My name:
Phone number:
Email:
Purpose (brand deal / collaboration / speaking / interview):
Budget (if applicable):
Timeline:
Relevant links:

Thank you.`
  )}`;

  return (
    <section className="section-space">
      <div className="container">
        <PageHeader
          title="Contact"
          subtitle="Professional contact options for business, academic, and collaboration inquiries."
        />

        <div className="row g-4">

          {/* LEFT COLUMN */}
          <div className="col-lg-6">
            <div className="card-3d p-4 p-md-5 h-100">

              <h4 className="fw-bold mb-2">Direct Contact</h4>

              <p className="text-muted">
                For business inquiries, speaking engagements, book orders,
                appointment scheduling, or professional collaborations,
                you may contact me directly.
              </p>

              {/* Appointment */}
              <Link
                to="/appointment"
                className="btn btn-outline-dark w-100 mb-3 rounded-pill"
              >
                <i className="bi bi-calendar-check me-2"></i>
                Book Appointment
              </Link>

              {/* Social Links */}
              <div className="d-flex gap-2">
                <a
                  className="btn btn-outline-dark w-100 rounded-pill"
                  href={SOCIALS.tiktokProfile}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-tiktok me-2"></i>TikTok
                </a>

                <a
                  className="btn btn-outline-dark w-100 rounded-pill"
                  href={SOCIALS.youtubeChannel}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-youtube me-2"></i>YouTube
                </a>
              </div>

              <div className="divider my-4"></div>

              <div className="text-muted small">
                Location: {OWNER.location}
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-lg-6">
            <div className="card-3d p-4 p-md-5 h-100">

            <h4 className="fw-bold mb-2">Quick Collaboration Request</h4>

              <p className="text-muted">
                Use the email template below for collaboration proposals, speaking invitations,
                or partnerships. You may also schedule a formal appointment directly.
              </p>

              <div className="d-flex flex-column gap-2">
                {/* Appointment Link */}
                <Link
                  to="/appointment"
                  className="btn btn-outline-dark w-100 rounded-pill"
                >
                  <i className="bi bi-calendar-check me-2"></i>
                  Schedule Collaboration Meeting
                </Link>

              </div>

                            <div className="text-muted small mt-3">
                Please provide complete details for faster response.
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
