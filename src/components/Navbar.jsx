import { NavLink, Link } from "react-router-dom";
import { OWNER, SOCIALS } from "../data/socials";

export default function SiteNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          {OWNER.name}<span className="text-warning">.</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-lg-2">
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/blog", "Blog"],
              ["/book", "Book"],
              ["/achievements", "Achievements"],
              ["/media", "Media"],
              ["/appointment", "Appointment"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink className="nav-link" to={to} end={to === "/"}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="d-flex gap-3 ms-lg-3 mt-3 mt-lg-0">
            <a className="text-light fs-5" href={SOCIALS.youtubeChannel} target="_blank" rel="noreferrer" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </a>
            <a className="text-light fs-5" href={SOCIALS.tiktokProfile} target="_blank" rel="noreferrer" aria-label="TikTok">
              <i className="bi bi-tiktok"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
