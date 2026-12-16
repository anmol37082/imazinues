"use client";

import { useState } from "react";
import styles from "./ContactInfo.module.css";

const contactDetails = [
  { key: "email", label: "Email", value: "hello@imazineus.com", href: "mailto:hello@imazineus.com" },
  { key: "phone-primary", label: "Phone", value: "82649 12163", href: "tel:+918264912163" },
  { key: "phone-secondary", label: "Phone", value: "88820 43435", href: "tel:+918882043435" },
  {
    key: "location",
    label: "Location",
    value: "SCO 12, Srishti Plaza, Dhakoli, Zirakpur, Punjab, near Delhi World Public School",
    href: "https://www.google.com/maps/search/?api=1&query=SCO+12+Srishti+Plaza+Dhakoli+Zirakpur+Punjab+near+Delhi+World+Public+School",
  },
];

export default function ContactInfo() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log(formData);
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className={styles.contactInfo}>
      <div className={styles.container}>
        <div className={styles.infoPanel} id="contact-details">
          <div>
            <span className={styles.kicker}>The first step</span>
            <h2>Good things happen when we connect.</h2>
            <p className={styles.infoCopy}>
              Tell us where you want to go. We&apos;ll bring the right people,
              ideas, and questions to help you get there.
            </p>
          </div>

          <div className={styles.detailList}>
            {contactDetails.map((item, index) => (
              <div key={item.key} className={styles.detailCard}>
                <span className={styles.detailIcon} aria-hidden="true">
                  {item.label === "Email" ? "@" : item.label === "Phone" ? "↗" : "⌖"}
                </span>
                <div>
                  <span className={styles.detailLabel}>{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className={styles.detailValue}>
                      {item.value}
                    </a>
                  ) : (
                    <span className={styles.detailValue}>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.availability}>
            <span className={styles.availabilityDot} />
            <span>Taking on new projects</span>
            <span className={styles.availabilityDivider}>·</span>
            <span>Usually replies in 1 business day</span>
          </div>
        </div>

        <div className={styles.formPanel} id="contact-form">
          <div className={styles.formHeading}>
            <span className={styles.kicker}>Start a conversation</span>
            <h2>What are you dreaming up?</h2>
            <p>Drop us a note. The more you share, the better we can help.</p>
          </div>
          <form onSubmit={handleSubmit} className={styles.form} aria-label="Contact form">
            <div className={styles.formRow}>
              <div
                className={`${styles.formGroup} ${focusedField === "name" ? styles.focused : ""}`}
              >
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  required
                  autoComplete="name"
                />
              </div>

              <div
                className={`${styles.formGroup} ${focusedField === "email" ? styles.focused : ""}`}
              >
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div
              className={`${styles.formGroup} ${focusedField === "subject" ? styles.focused : ""}`}
            >
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Website design, SEO, or other"
                value={formData.subject}
                onChange={handleChange}
                onFocus={() => setFocusedField("subject")}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>

            <div
              className={`${styles.formGroup} ${styles.messageGroup} ${focusedField === "message" ? styles.focused : ""}`}
            >
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your project..."
                rows={6}
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>

            <div className={styles.formFooter}>
              <button
                type="submit"
                className={`${styles.btnSubmit} ${isSubmitting ? styles.submitting : ""} ${submitted ? styles.submitted : ""}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : submitted ? "Message sent!" : "Send your message"}
                <span aria-hidden="true">↗</span>
              </button>
              <p className={styles.privacyNote}>
                Your details stay between us. No spam, ever.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
