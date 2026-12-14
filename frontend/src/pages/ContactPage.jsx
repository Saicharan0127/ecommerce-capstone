import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please fill in all fields before submitting.");
      return;
    }
    setStatus(`Thanks, ${form.name.trim()}! Your inquiry has been noted.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page-container narrow-page">
      <h1>Contact Us</h1>
      <p className="lead-text">
        Questions about catalog inventory, architecture, or collaboration? Reach out below.
      </p>

      <div className="contact-layout">
        <form className="info-card product-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="contact-name">Full Name</label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows="4"
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Send Inquiry
          </button>

          {status && (
            <p className="toast-inline" role="status">
              {status}
            </p>
          )}
        </form>

        <aside className="info-card">
          <h2>Developer Info</h2>
          <p><strong>Maintainer:</strong> A.V. Sai Charan</p>
          <p><strong>Location:</strong> Undavalli, Guntur, Andhra Pradesh</p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a href="https://github.com/Saicharan0127" target="_blank" rel="noopener noreferrer">
              github.com/Saicharan0127
            </a>
          </p>
        </aside>
      </div>
    </div>
  );
}
