"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SectionLink } from "@/components/section-link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">N</span>
          <span>nijesh shrestha</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <SectionLink key={link.href} href={link.href} className="nav-link">
              {link.label}
            </SectionLink>
          ))}
          <span className="nav-divider" aria-hidden="true" />
          <Link href="/resume" className="nav-resume">
            Resume
          </Link>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <SectionLink key={link.href} href={link.href} className="mobile-nav-link" onClick={() => setOpen(false)}>
              {link.label}
            </SectionLink>
          ))}
          <Link href="/resume" className="nav-resume" onClick={() => setOpen(false)}>
            Resume
          </Link>
        </nav>
      )}
    </header>
  );
}
