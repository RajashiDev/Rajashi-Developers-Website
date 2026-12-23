
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";

const links = [
  ["Home", "/"],
  ["Overview", "/about"],
  ["Projects", "/projects"],
  // ["Expertise", "#expertise"],
  // ["Gallery", "#gallery"],
  ["Leadership", "/leadership"],
  ["Contact", "/contact"]
];

{links.map(([label, href]) => (
  <Link href={href} key={label}>
    {label}
  </Link>
))}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a
        className="brand"
        href="/"
        aria-label="Rajashi Developers home"
      >
        <Image
          src="/logo/1.png"
          alt="Rajashi Developers Logo"
          width={70}
          height={70}
          className="brand-logo"
          priority
          style={{
    display: "block",
    marginRight: "10px",
    marginLeft: 0
  }}
        />

        <span className="brand-name"  style={{
  fontSize: "20px",
}}>
          RAJASHI
          <small style={{
  fontSize: "10px",
}}>DEVELOPERS PRIVATE LIMITED</small>
        </span>
      </a>

      <nav
        className={open ? "main-nav is-open" : "main-nav"}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
             style={{
  fontSize: "15px",
}}
          >
            {label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href="/contact">
        Let’s connect <ArrowUpRight size={15} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
