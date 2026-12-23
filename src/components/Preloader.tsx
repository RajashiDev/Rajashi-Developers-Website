
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [opening, setOpening] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const key = "rajashi-preloader-shown";

    if (sessionStorage.getItem(key) === "true") {
      return;
    }

    sessionStorage.setItem(key, "true");
    setVisible(true);

    const openTimer = window.setTimeout(() => {
      setOpening(true);
    }, 500);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 3200);

    const finishTimer = window.setTimeout(() => {
      setVisible(false);
    }, 4100);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`rajashi-intro ${
        opening ? "gate-open" : ""
      } ${exiting ? "intro-exit" : ""}`}
    >
      {/* Opening Gates */}
      <div className="intro-gate intro-gate-left" />
      <div className="intro-gate intro-gate-right" />

      {/* Center Content */}
      <div className="intro-content">
        <div className="intro-logo">
          <Image
            src="/logo/1.png"
            alt="Rajashi Developers"
            width={150}
            height={150}
            priority
            className="intro-logo-image"
          />
        </div>

        <h1>RAJASHI</h1>

        <p className="intro-subtitle">
          DEVELOPERS PRIVATE LIMITED
        </p>

        <div className="intro-progress">
          <span />
        </div>

        <span className="intro-tagline">
          CRAFTING SPACES. CREATING LEGACIES.
        </span>
      </div>
    </div>
  );
}
