
import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">

        <div>
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">
              <Image
                src="/logo/1.png"
                alt="Rajashi Developers Logo"
                width={80}
                height={80}
                className="brand-logo"
                priority
                style={{
                  display: "block",
                  marginRight: "10px",
                  marginLeft: 0
                }}
              />
            </span>
            <span
              className="brand-name"
              style={{ fontSize: "23px" }}
            >
              RAJASHI
              <small style={{ fontSize: "12px", display: "block" }}>
                DEVELOPERS PRIVATE LIMITED
              </small>
            </span>
          </a>

          <p
            className="footer-note"
            style={{
              fontSize: "17px",
              lineHeight: "1.8",
              marginTop: "18px"
            }}
          >
            Thoughtful development.<br />
            Grounded in place. Built for purpose.
          </p>
        </div>

        <div>
          <span
            className="footer-label"
            style={{ fontSize: "14px", marginBottom: "16px", display: "block" }}
          >
            EXPLORE
          </span>
          <a href="/about" style={{ fontSize: "16px" }}>About Rajashi</a>
          <a href="/projects" style={{ fontSize: "16px" }}>Our projects</a>
          <a href="/leadership" style={{ fontSize: "16px" }}>Leadership</a>
        </div>

        <div>
          <span
            className="footer-label"
            style={{ fontSize: "14px", marginBottom: "16px", display: "block" }}
          >
            FOCUS AREAS
          </span>
          <a href="/projects" style={{ fontSize: "16px" }}>Kolkata · Residential</a>
          <a href="/projects" style={{ fontSize: "16px" }}>Uttar Pradesh · Industrial</a>
          <a href="/projects" style={{ fontSize: "16px" }}>Construction services</a>
          <a href="/projects" style={{ fontSize: "16px" }}>Materials supply</a>
        </div>

        <div>
          <span
            className="footer-label"
            style={{ fontSize: "14px", marginBottom: "16px", display: "block" }}
          >
            REGISTERED OFFICE ADDRESS
          </span>

          <p
            className="footer-address"
            style={{
              fontSize: "16px",
              lineHeight: "1.9",
              display: "flex",
              alignItems: "flex-start",
              gap: "8px"
            }}
          >
            <MapPin size={18} />
            <span>
              59 Park Street,<br />
              Kolkata, West Bengal, India
            </span>
          </p>

          <a
            className="footer-contact-link"
            href="/contact"
            style={{ fontSize: "16px" }}
          >
            Discuss an opportunity <ArrowUpRight size={17} />
          </a>
        </div>

      </div>

      <div
        className="footer-bottom"
        style={{
          fontSize: "14px",
          lineHeight: "1.8",
          paddingTop: "22px",
          paddingBottom: "22px"
        }}
      >
        <span>
          © {new Date().getFullYear()} Rajashi Developers Private Limited. All rights reserved.
        </span>

        <span>Kolkata, India</span>

        <span>
          This website is developed by{" "}
          <a
            href="https://www.slingverse.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            SlingVerse Technology Pvt. Ltd.
          </a>
        </span>
      </div>
    </footer>
  );
}
