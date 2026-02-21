import PageHeader from "../components/PageHeader";
import { education, professions, achievements } from "../data/achievements";

export default function AchievementsPage() {
  return (
    <section className="achievements-section py-5">
      <div className="container">

        {/* Premium Header */}
        <div className="text-center mb-5">
          <span className="ach-kicker">Professional Journey</span>
          <h2 className="fw-bold display-6 mt-3">
            Education, Career & Achievements
          </h2>
          <p className="text-muted col-lg-7 mx-auto">
            A structured overview of academic excellence, leadership roles,
            and milestones that define credibility and growth.
          </p>
        </div>

        {/* EDUCATION */}
        <div className="mb-5">
          <h4 className="section-title mb-4">🎓 Education</h4>
          <div className="row g-4">
            {education.map((e, idx) => (
              <div className="col-md-6" key={idx}>
                <div className="premium-card h-100">
                  <div className="year-badge">{e.year}</div>
                  <h5 className="fw-bold mt-3">{e.degree}</h5>
                  <div className="text-muted">{e.institute}</div>
                  <p className="small text-muted mt-2 mb-0">{e.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROFESSION */}
        <div className="mb-5">
          <h4 className="section-title mb-4">💼 Professional Career</h4>
          <div className="row g-4">
            {professions.map((p, idx) => (
              <div className="col-md-6" key={idx}>
                <div className="premium-card h-100">
                  <div className="year-badge">{p.years}</div>
                  <h5 className="fw-bold mt-3">{p.role}</h5>
                  <div className="text-muted">{p.org}</div>
                  <p className="small text-muted mt-2 mb-0">{p.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div>
          <h4 className="section-title mb-4">🏆 Milestones & Achievements</h4>
          <div className="row g-4">
            {achievements.map((a, idx) => (
              <div className="col-md-6 col-lg-4" key={idx}>
                <div className="premium-ach-card h-100">
                  <div className="ach-year">{a.year}</div>
                  <h6 className="fw-bold mt-3">{a.title}</h6>
                  <p className="small text-muted mb-0">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
