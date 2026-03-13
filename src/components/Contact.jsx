import { useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sheetFormRef = useRef(null);
  const mailFormRef = useRef(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      // Submit to Google Apps Script → saves in sheet
      if (sheetFormRef.current) {
        sheetFormRef.current.submit();
      }

      // Small delay, then submit to FormSubmit → sends email
      setTimeout(() => {
        if (mailFormRef.current) {
          mailFormRef.current.submit();
        }

        setStatus("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("Something went wrong while sending.");
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-wrapper">
        <div className="contact-left">
          <div className="contact-topline">
            <span className="contact-line"></span>
            <p>Contacts</p>
          </div>

          <h2>
            Have a project?
            <br />
            Let’s talk!
          </h2>

          <div className="contact-icons">
            <a
              href="https://github.com/Dheeraj142002"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/dheeraj-narayankar-a4951426a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="contact-right">
          <form onSubmit={sendMessage} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Write your message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Submit"}
            </button>

            {status && <p className="form-status">{status}</p>}
          </form>

          {/* Hidden iframe for sheet */}
          <iframe
            name="sheet_iframe"
            title="sheet_iframe"
            style={{ display: "none" }}
          ></iframe>

          {/* Hidden iframe for email */}
          <iframe
            name="mail_iframe"
            title="mail_iframe"
            style={{ display: "none" }}
          ></iframe>

          {/* Hidden form for Google Sheet via Apps Script */}
<form
  ref={sheetFormRef}
action="https://script.google.com/macros/s/AKfycbzh5GF3H0cmPRpO8n1ifZxNbCyQO9mCj15kbo_GI4mlp24fR_PZYYxLbKcTpupnzF6P4Q/exec"
  method="POST"
  target="sheet_iframe"
  style={{ display: "none" }}
>
  <input type="text" name="name" value={formData.name} readOnly />
  <input type="email" name="email" value={formData.email} readOnly />
  <textarea name="message" value={formData.message} readOnly />
</form>


{/* Hidden form for Gmail via FormSubmit */}
<form
  ref={mailFormRef}
  action="https://formsubmit.co/dheerajmn14@gmail.com"
  method="POST"
  target="mail_iframe"
  style={{ display: "none" }}
>
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_subject" value="New Portfolio Contact Message" />
  <input type="hidden" name="_template" value="table" />

  <input type="text" name="name" value={formData.name} readOnly />
  <input type="email" name="email" value={formData.email} readOnly />
  <textarea name="message" value={formData.message} readOnly />
</form>
        </div>
      </div>
    </section>
  );
} 