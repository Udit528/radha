import PageHeader from "../components/PageHeader";
import { OWNER } from "../data/socials";
import { Link } from "react-router-dom";

export default function Book() {
  return (
    <section className="section-space">
      <div className="container">
        <PageHeader
          title="How Money Shapes Life"
        />

        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <div className="card-3d p-4">
              <div className="book-thumb">
                <img
                  src="/images/cover.webp"
                  alt="Book Cover"
                  className="book-image"
                />
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card-3d p-4 p-md-5">
              <h3 className="fw-bold mb-2">How Money Shapes Life</h3>

              <p className="text-muted">
                “How Money Shapes Life” is a practical guide to building financial discipline,
                improving decision-making, and understanding how everyday money habits shape
                confidence, opportunities, and long-term success.
              </p>

              <div className="row g-3 mt-2">
                {[
                  { title: "Mindset & Discipline", desc: "Build habits that create stability and confidence." },
                  { title: "Money / Life Lessons", desc: "Understand how money influences choices and character." },
                  { title: "Struggle to Success", desc: "Learn growth-focused lessons from real experiences." },
                  { title: "Practical Strategy", desc: "Simple steps you can apply immediately in daily life." },
                ].map((item) => (
                  <div className="col-md-6" key={item.title}>
                    <div className="kpi">
                      <div className="fw-bold">{item.title}</div>
                      <div className="text-muted small">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="divider my-4"></div>

              <h5 className="fw-bold">How to Buy</h5>
              <ol className="text-muted mb-0">
                <li>Submit your order request with name, phone number, and quantity.</li>
                <li>I will respond with price and payment method.</li>
                <li>After confirmation, delivery / pickup details will be shared.</li>
              </ol>

              <div className="d-flex gap-2 flex-wrap mt-4">
                {/* If you really want appointment page for ordering */}
                <Link to="/appointment" className="btn btn-warning btn-glow rounded-pill px-4">
                  Order Now
                </Link>

                <Link to="/appointment" className="btn btn-outline-dark rounded-pill px-4">
                  Bulk Order Inquiry
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
