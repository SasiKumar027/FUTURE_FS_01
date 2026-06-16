import { useState } from "react";
import emailjs from "@emailjs/browser";
import useReveal from "./useReveal";
 
// ─── Replace these with your actual EmailJS credentials ───────────────────────
const EMAILJS_SERVICE_ID  = "service_yntj6mq";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_48ah51p";  // e.g. "template_xyz456"
const EMAILJS_PUBLIC_KEY  = "04K5xDM79IpuzWQGh";   // e.g. "abcDEFghiJKL"
// ──────────────────────────────────────────────────────────────────────────────
 
export default function Contact() {
  const h    = useReveal();
  const info = useReveal();
  const form = useReveal();
 
  const [fields, setFields]   = useState({ name: "", email: "", subject: "", message: "" });
  const [success, setSuccess] = useState(false);
  const [error,   setError]   = useState(false);
  const [loading, setLoading] = useState(false);
 
  const handleChange = (e) =>
    setFields({ ...fields, [e.target.name]: e.target.value });
 
  const handleSubmit = async () => {
    // Basic validation
    if (!fields.name || !fields.email || !fields.message) {
      alert("Please fill in all required fields.");
      return;
    }
 
    setLoading(true);
    setError(false);
    setSuccess(false);
 
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    fields.name,
          from_email:   fields.email,
          subject:      fields.subject || "New message from portfolio",
          message:      fields.message,
          to_email:     "sasikumarchodavarapu2005@gmail.com",
        },
        EMAILJS_PUBLIC_KEY
      );
 
      setSuccess(true);
      setFields({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSuccess(false), 6000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setError(true);
      setTimeout(() => setError(false), 6000);
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <section id="contact" style={{ padding: "6rem 4rem" }}>
      <div className="section-header reveal" ref={h}>
        <span className="section-num">06 /</span>
        <h2 className="section-title">CONTACT</h2>
        <div className="section-line" />
      </div>
 
      <div className="contact-wrapper">
        {/* ── Left: Contact Info ── */}
        <div className="contact-info reveal" ref={info}>
          <h3>Let's Build Something Together</h3>
          <p>
            Have a project in mind, a collaboration idea, or just want to connect?
            I'm always open to exciting opportunities and conversations.
          </p>
          <div className="contact-detail">
            <div className="contact-icon">✉</div>
            <span>sasikumarchodavarapu2005@gmail.com</span>
          </div>
          <div className="contact-detail">
            <div className="contact-icon">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
            <span>github.com/SasiKumar027</span>
          </div>
          <div className="contact-detail">
            <div className="contact-icon">in</div>
            <span>linkedin.com/in/sasi-kumar-82046b2ab</span>
          </div>
        </div>
 
        {/* ── Right: Contact Form ── */}
        <div className="contact-form reveal" ref={form}>
 
          {success && (
            <div className="form-success">
              ✓ Message sent! I'll get back to you soon.
            </div>
          )}
 
          {error && (
            <div className="form-error">
              ✗ Something went wrong. Please try again or email me directly.
            </div>
          )}
 
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input
                name="name"
                value={fields.name}
                onChange={handleChange}
                placeholder="Sasi Kumar"
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label>Your Email</label>
              <input
                name="email"
                type="email"
                value={fields.email}
                onChange={handleChange}
                placeholder="sasi1108@example.com"
                disabled={loading}
              />
            </div>
          </div>
 
          <div className="form-group">
            <label>Subject</label>
            <input
              name="subject"
              value={fields.subject}
              onChange={handleChange}
              placeholder="Project collaboration, opportunity..."
              disabled={loading}
            />
          </div>
 
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={fields.message}
              onChange={handleChange}
              rows={6}
              placeholder="Tell me about your project or idea..."
              disabled={loading}
            />
          </div>
 
          <button
            className="btn-submit"
            onClick={handleSubmit}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Sending..." : "Send Message →"}
          </button>
 
        </div>
      </div>
    </section>
  );
}