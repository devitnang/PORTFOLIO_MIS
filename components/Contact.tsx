"use client";
import { useState, useRef } from "react";
import styles from "./Contact.module.css";
import ScrollReveal from "./ScrollReveal";

interface FormState {
  fullname: string;
  email: string;
  message: string;
}

interface Errors {
  fullname?: string;
  email?: string;
  message?: string;
}

// Professional message validation helper
export function validateMessageContent(rawMessage: string): string | null {
  const trimmed = rawMessage.trim();

  // 1. Required / Empty check
  if (!trimmed) {
    return "Please enter your message.";
  }

  // 2. Minimum length (10 chars after trim)
  if (trimmed.length < 10) {
    return "Message must be at least 10 characters.";
  }

  // 3. Maximum length (1000 chars)
  if (rawMessage.length > 1000 || trimmed.length > 1000) {
    return "Message cannot exceed 1,000 characters.";
  }

  // 4. Invalid content / Security check (Control characters, suspicious scripts)
  const hasControlChars = /[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(rawMessage);
  const hasScriptTags = /<\s*script/i.test(rawMessage) || /javascript:/i.test(rawMessage);

  if (hasControlChars || hasScriptTags) {
    return "Please enter a valid message.";
  }

  return null;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ fullname: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.fullname.trim() || form.fullname.trim().length < 2) {
      e.fullname = "Full name must be at least 2 characters.";
    }

    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }

    const msgError = validateMessageContent(form.message);
    if (msgError) {
      e.message = msgError;
    }

    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newForm = { ...form, [name]: value };
    setForm(newForm);

    // Dynamic message validation if touched or edited
    if (name === "message") {
      const msgErr = validateMessageContent(value);
      setErrors((prev) => ({ ...prev, message: msgErr || undefined }));
    } else if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    if (name === "message") {
      const msgErr = validateMessageContent(form.message);
      setErrors((prev) => ({ ...prev, message: msgErr || undefined }));
    }
  };

  const currentMsgErr = validateMessageContent(form.message);
  const isMessageValid = currentMsgErr === null;
  const isFormValid =
    form.fullname.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    isMessageValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTouched({ fullname: true, email: true, message: true });
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname: form.fullname.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ fullname: "", email: "", message: "" });
        setErrors({});
        setTouched({});
      } else {
        const data = await res.json();
        if (data.error) {
          setErrors((prev) => ({ ...prev, message: data.error }));
        }
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <div className="title-divider" />
          <p className="section-subtitle">Have a question or want to work together? Drop me a message.</p>
        </ScrollReveal>

        <div className={styles.grid}>
          {/* Contact Info */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className={styles.info}>
              <h3 className={styles.infoTitle}>Let&apos;s Connect</h3>
              <p className={styles.infoText}>
                I&apos;m open to internship opportunities, project collaborations, and general
                conversations about MIS and technology. Feel free to reach out!
              </p>
              <div className={styles.contactList}>
                <a
                  href="https://github.com/devitnang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                >
                  <div className={styles.contactIcon}>
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLabel}>GitHub</div>
                    <div className={styles.contactValue}>@devitnang</div>
                  </div>
                </a>

                <a
                  href="https://t.me/nangdevit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                >
                  <div className={styles.contactIcon}>
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M11.944 0A12 12 0 1 0 24 12 12 12 0 0 0 11.944 0zm5.78 8.275-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.46c.537-.194 1.006.131.833.94z" />
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLabel}>Telegram</div>
                    <div className={styles.contactValue}>@nangdevit</div>
                  </div>
                </a>

                <a
                  href="mailto:devit.nang@gmail.com"
                  className={styles.contactItem}
                >
                  <div className={styles.contactIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M2 7l10 7 10-7" />
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLabel}>Email</div>
                    <div className={styles.contactValue}>devit.nang@gmail.com</div>
                  </div>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="left" delay={0.2}>
            <form id="contact-form" ref={formRef} onSubmit={handleSubmit} className={styles.form} noValidate>
              {status === "success" && (
                <div className={styles.alertSuccess}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Message sent! I&apos;ll get back to you soon.
                </div>
              )}
              {status === "error" && (
                <div className={styles.alertError}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  Something went wrong. Please check your message and try again.
                </div>
              )}

              <div className={styles.field}>
                <label htmlFor="fullname" className={styles.label}>Full Name <span className={styles.req}>*</span></label>
                <input
                  id="fullname"
                  name="fullname"
                  type="text"
                  autoComplete="name"
                  className={`${styles.input} ${errors.fullname ? styles.inputError : ""}`}
                  placeholder="e.g. Nang Devit"
                  value={form.fullname}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.fullname && <span className={styles.errorMsg}>{errors.fullname}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>Email Address <span className={styles.req}>*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                  placeholder="e.g. devitnang@example.com"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>
                  Message <span className={styles.req}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.message}
                />
                <div className={styles.fieldFooter}>
                  {errors.message ? (
                    <span className={styles.errorMsg}>{errors.message}</span>
                  ) : (
                    <span />
                  )}
                  <span
                    className={`${styles.charCounter} ${form.message.length > 1000 ? styles.charCounterError : ""
                      }`}
                  >
                    {form.message.length} / 1000
                  </span>
                </div>
              </div>

              <button
                type="submit"
                id="send-message-btn"
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status === "loading" || !isFormValid}
              >
                {status === "loading" ? (
                  <>
                    <span className={styles.spinner} />
                    Sending...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Send Message
                  </>
                )}
              </button>

              <p className={styles.telegramNote}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M11.944 0A12 12 0 1 0 24 12 12 12 0 0 0 11.944 0zm5.78 8.275-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.46c.537-.194 1.006.131.833.94z" />
                </svg>
                Messages are delivered via Telegram bot.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
