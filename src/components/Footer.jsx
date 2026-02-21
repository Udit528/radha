import { Link } from "react-router-dom";
import { OWNER, SOCIALS } from "../data/socials";

export default function Footer() {
  return (
    <footer className="footer-premium pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4">

          {/* Column 1 - About */}
          <div className="col-lg-4 col-md-6">
            <h5 className="footer-title">{OWNER.name}</h5>
            <p className="footer-text">
              Business & Economics professional, Lecturer, and Author of 
              <span className="fw-semibold"> “How Money Shapes Life”</span>.
              Dedicated to advancing financial awareness, strategic thinking,
              and economic empowerment through education and digital platforms.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="footer-subtitle">Quick Links</h6>
            <ul className="footer-links list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/book">Book</Link></li>
              <li><Link to="/achievements">Achievements</Link></li>
              <li><Link to="/media">Media</Link></li>
              <li><Link to="/appointment">Appointment</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-subtitle">Contact</h6>
            <p className="footer-text mb-0">
              <i className="bi bi-geo-alt me-2"></i>
              {OWNER.location}
            </p>
          </div>

          {/* Column 4 - Social */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-subtitle">Connect</h6>

            <div className="footer-social d-flex gap-3 mt-3">
              <a href={SOCIALS.tiktokProfile} target="_blank" rel="noreferrer" aria-label="TikTok">
                <i className="bi bi-tiktok"></i>
              </a>

              <a href={SOCIALS.youtubeChannel} target="_blank" rel="noreferrer" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="footer-divider my-4" />

        <div className="text-center footer-bottom small">
          © {new Date().getFullYear()} {OWNER.name}. All Rights Reserved.
          <br />
          <span className="footer-credit">
            Designed & Developed by <strong>UR COMPLETE IT SOLUTION❤️</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
