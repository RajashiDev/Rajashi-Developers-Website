
"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const COLORS = {
  olive: "#68764B",
  darkOlive: "#343B2B",
  sand: "#E8DDC8",
  warm: "#F7F4EC",
  border: "#DED5C3",
  muted: "#777765",
  lightOlive: "#9AA584",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: "49px",
  padding: "0 16px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: "11px",
  background: "#FFFFFF",
  color: COLORS.darkOlive,
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  transition: "all 0.3s ease",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: COLORS.darkOlive,
  marginBottom: "9px",
};

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    message: "",
    consent: false,
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function updateField(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));

    if (status) setStatus(null);
  }

  function updatePhone(e: React.ChangeEvent<HTMLInputElement>) {
    // Accept digits only, limit to 10 Indian mobile digits
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);

    setForm((prev) => ({
      ...prev,
      phone: digits,
    }));

    if (status) setStatus(null);
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setStatus(null);

    if (!form.consent) {
      setStatus({
        type: "error",
        message: "Please accept the Privacy Policy to continue.",
      });
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit Indian mobile number.",
      });
      return;
    }

    setLoading(true);

    try {
      const payload = {
        "Full Name": form.fullName.trim(),
        "Phone Number": `+91${form.phone}`,
        "Email Address": form.email.trim(),
        "Message / Requirement": form.message.trim(),
        "Privacy Consent": "Accepted",
        _subject: `New Contact Enquiry - ${form.fullName}`,
        _template: "table",
        _captcha: "false",
        _replyto: form.email.trim(),
      };

      const response = await fetch(
        "https://formsubmit.co/ajax/rajashi.dev@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || result.success !== "true") {
        throw new Error(
          result.message ||
            `Unable to send your enquiry. Server returned ${response.status}.`
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
      });

      setForm({
        fullName: "",
        phone: "",
        email: "",
        message: "",
        consent: false,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        background: COLORS.warm,
        borderRadius: "16px",
        padding: "clamp(18px, 3vw, 28px)",
      }}
    >
      {/* FORM HEADING */}

      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            color: COLORS.olive,
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          CONTACT ENQUIRY
        </div>

        <h2
          style={{
            fontSize: "clamp(24px, 3vw, 32px)",
            color: COLORS.darkOlive,
            margin: "0 0 9px",
            fontWeight: 750,
          }}
        >
          Tell us about your project
        </h2>

        <p
          style={{
            color: COLORS.muted,
            fontSize: "13px",
            margin: 0,
            lineHeight: 1.7,
          }}
        >
          Fill in your details and share your requirements with us.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* FORM GRID */}

        <div className="contact-grid">
          {/* FULL NAME */}

          <div>
            <label style={labelStyle} htmlFor="fullName">
              Full Name *
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={updateField}
              placeholder="John Doe"
              autoComplete="name"
              style={inputStyle}
              required
              maxLength={100}
            />
          </div>

          {/* PHONE NUMBER */}

          <div>
            <label style={labelStyle} htmlFor="phone">
              Phone Number *
            </label>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                height: "49px",
                border: `1px solid ${COLORS.border}`,
                borderRadius: "11px",
                background: "#FFFFFF",
                overflow: "hidden",
                boxSizing: "border-box",
              }}
            >
              <span
                style={{
                  padding: "0 12px 0 16px",
                  color: COLORS.darkOlive,
                  fontSize: "14px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  borderRight: `1px solid ${COLORS.border}`,
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                🇮🇳 +91
              </span>

              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                value={form.phone}
                onChange={updatePhone}
                placeholder="98765 43210"
                autoComplete="tel-national"
                required
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit Indian mobile number."
                style={{
                  ...inputStyle,
                  border: "none",
                  borderRadius: 0,
                  height: "100%",
                  padding: "0 12px",
                  minWidth: 0,
                }}
              />
            </div>
          </div>

          {/* EMAIL ADDRESS */}

          <div className="full-width">
            <label style={labelStyle} htmlFor="email">
              Email Address *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              placeholder="john@example.com"
              autoComplete="email"
              style={inputStyle}
              required
              maxLength={150}
            />
          </div>
        </div>

        {/* MESSAGE */}

        <div style={{ marginTop: "25px" }}>
          <label style={labelStyle} htmlFor="message">
            Message / Requirement *
          </label>

          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={updateField}
            placeholder="Tell us about your project requirements..."
            required
            maxLength={5000}
            rows={6}
            style={{
              ...inputStyle,
              height: "160px",
              padding: "15px 16px",
              resize: "vertical",
              lineHeight: 1.7,
            }}
          />
        </div>

        {/* PRIVACY CONSENT */}

        <label
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "flex-start",
            margin: "25px 0",
            fontSize: "12px",
            lineHeight: 1.8,
            color: COLORS.muted,
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={updateField}
            required
            style={{
              width: "19px",
              height: "19px",
              accentColor: COLORS.olive,
              flexShrink: 0,
              marginTop: "1px",
              cursor: "pointer",
            }}
          />

          <span>
            I explicitly consent to Rajashi processing my data
            to respond to my enquiry as per the{" "}

            <a
              href="/privacy-policy"
              target="_blank"
              rel="noreferrer"
              style={{
                color: COLORS.olive,
                fontWeight: 700,
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Privacy Policy
            </a>.
          </span>
        </label>

        {/* SUCCESS / ERROR MESSAGE */}

        {status && (
          <div
            role="status"
            aria-live="polite"
            style={{
              padding: "14px",
              borderRadius: "10px",
              marginBottom: "18px",
              display: "flex",
              gap: "10px",
              alignItems: "flex-start",
              background:
                status.type === "success"
                  ? "#E8F0DF"
                  : "#F9E8E3",
              color:
                status.type === "success"
                  ? "#3D6337"
                  : "#A13D30",
              fontSize: "13px",
              lineHeight: 1.6,
              border:
                `1px solid ${
                  status.type === "success"
                    ? "#C9D9B9"
                    : "#EBC9C0"
                }`,
            }}
          >
            {status.type === "success" ? (
              <CheckCircle2 size={19} />
            ) : (
              <AlertCircle size={19} />
            )}

            {status.message}
          </div>
        )}

        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            height: "55px",
            border: "1px solid transparent",
            borderRadius: "11px",
            background: loading
              ? COLORS.lightOlive
              : COLORS.olive,
            color: "#FFFFFF",
            fontSize: "14px",
            fontWeight: 750,
            cursor: loading
              ? "not-allowed"
              : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            transition: "all 0.3s ease",
            boxShadow: "0 5px 15px rgba(104,118,75,0.18)",
          }}
        >
          {loading ? "SENDING..." : "SUBMIT"}

          {!loading && <Send size={17} />}
        </button>

        <p
          style={{
            textAlign: "center",
            color: COLORS.muted,
            fontSize: "11px",
            marginTop: "16px",
            lineHeight: 1.6,
          }}
        >
          Your information will be used only to respond to your enquiry.
        </p>
      </form>

      {/* RESPONSIVE CSS */}

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px 20px;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .contact-grid input:focus,
        textarea:focus {
          border-color: ${COLORS.olive} !important;
          box-shadow: 0 0 0 3px rgba(104, 118, 75, 0.12);
          outline: none;
        }

        .contact-grid input::placeholder,
        textarea::placeholder {
          color: #A29D8C;
        }

        button:hover:not(:disabled) {
          background: ${COLORS.darkOlive} !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(52, 59, 43, 0.2);
        }

        @media (max-width: 600px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .full-width {
            grid-column: auto;
          }
        }
      `}</style>
    </div>
  );
}