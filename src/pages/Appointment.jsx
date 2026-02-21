import { useState } from "react";
import PageHeader from "../components/PageHeader";

function Spinner() {
  return (
    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
  );
}

function Popup({ open, type, title, message, onClose }) {
  if (!open) return null;

  return (
    <div className="popup-backdrop" onClick={onClose}>
      <div className={`popup-card ${type}`} onClick={(e) => e.stopPropagation()}>
        <div className="popup-head">
          <div className="popup-icon">{type === "success" ? "✅" : type === "loading" ? "⏳" : "❌"}</div>
          <div className="popup-title">{title}</div>
          <button className="popup-close" onClick={onClose}>✕</button>
        </div>
        <div className="popup-msg">{message}</div>
        <div className="popup-actions">
          <button className="btn btn-dark rounded-pill px-4" onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
}

export default function Appointment() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "Appointment Request",
    purpose: "Brand Deal / Collaboration",
    date: "",
    time: "",
    message: "",
    website: "", // honeypot
  });

  const [sending, setSending] = useState(false);
  const [popup, setPopup] = useState({ open: false, type: "success", title: "", message: "" });

  function update(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function openPopup(type, title, message) {
    setPopup({ open: true, type, title, message });
  }

  function closePopup() {
    setPopup((p) => ({ ...p, open: false }));
  }

  function validate() {
    if (form.website) return "Spam detected.";
    if (!form.fullName) return "Full Name is required.";
    if (!form.phone) return "Phone Number is required.";
    if (!form.email) return "Email is required.";
    if (!form.date) return "Preferred Date is required.";
    if (!form.time) return "Preferred Time is required.";
    if (!form.message) return "Message is required.";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const err = validate();
    if (err) {
      openPopup("error", "Please fix the form", err);
      return;
    }

    try {
      setSending(true);
      openPopup("loading", "Sending...", "Please wait while we send your appointment request.");

        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/send-appointment`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          }
        );


      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Server error. Please try again.");
      }

      openPopup("success", "Appointment Sent ✅", "Your request has been sent successfully. You will get a reply soon.");

      setForm({
        fullName: "",
        phone: "",
        email: "",
        subject: "Appointment Request",
        purpose: "Brand Deal / Collaboration",
        date: "",
        time: "",
        message: "",
        website: "",
      });
    } catch (error) {
      openPopup("error", "Failed to send ❌", error.message || "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section-space">
      <div className="container">
        <PageHeader title="Book Appointment" subtitle="Schedule professionally with complete details." />

        <div className="row g-4 justify-content-center">
          <div className="col-lg-10">
            <div className="card-3d p-4 p-md-5">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name *</label>
                    <input className="form-control btn-glow" name="fullName" value={form.fullName} onChange={update} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number *</label>
                    <input className="form-control btn-glow" name="phone" value={form.phone} onChange={update} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Your Email *</label>
                    <input type="email" className="form-control btn-glow" name="email" value={form.email} onChange={update} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Subject</label>
                    <input className="form-control btn-glow" name="subject" value={form.subject} onChange={update} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Purpose</label>
                    <select className="form-select btn-glow" name="purpose" value={form.purpose} onChange={update}>
                      <option>Brand Deal / Collaboration</option>
                      <option>YouTube Collaboration</option>
                      <option>Business Consultation</option>
                      <option>Speaking / Event</option>
                      <option>Interview / Podcast</option>
                      <option>Book Inquiry</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Preferred Date *</label>
                    <input type="date" className="form-control btn-glow" name="date" value={form.date} onChange={update} />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Preferred Time *</label>
                    <input type="time" className="form-control btn-glow" name="time" value={form.time} onChange={update} />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Message *</label>
                    <textarea className="form-control btn-glow" rows="5" name="message" value={form.message} onChange={update} />
                  </div>

                  {/* honeypot */}
                  <div className="hp-field" aria-hidden="true">
                    <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
                  </div>
                </div>

                <button className="btn btn-warning btn-glow mt-4 w-100" disabled={sending}>
                  {sending ? (<><Spinner />Sending...</>) : "Send Appointment"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <Popup open={popup.open} type={popup.type} title={popup.title} message={popup.message} onClose={closePopup} />
      </div>
    </section>
  );
}
