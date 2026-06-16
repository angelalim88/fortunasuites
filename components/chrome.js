"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../lib/site-data";

export function PageContainer({ children, wide = false, narrow = false }) {
  const className = [
    "page-container",
    wide ? "page-container-wide" : "",
    narrow ? "page-container-narrow" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={className}>{children}</div>;
}

export function BrandUtilityBar() {
  return (
    <div className="utility-bar">
      <div className="page-container utility-inner">
        <div className="utility-links">
          <span>Help</span>
          <span>My Trips</span>
          <span>Sign In or Join</span>
        </div>
        <div className="bonvoy-badge">FORTUNA CLUB</div>
      </div>
    </div>
  );
}

export function HotelHeader() {
  const pathname = usePathname();

  return (
    <header className="hotel-header">
      <div className="page-container hotel-header-inner">
        <Link href="/" className="brand-mark" aria-label="Fortuna Suites home">
          <div className="brand-symbol">F</div>
          <div className="brand-text">SUITES</div>
        </Link>

        <div className="hotel-meta">
          <h2>Fortuna Suites Yogyakarta</h2>
          <div className="hotel-meta-line">
            <span>Hotel Details</span>
            <span>Jalan Ringroad Utara, Yogyakarta, Indonesia</span>
            <span>+62 227 4600 8888</span>
            <span>4.7 (1216 reviews)</span>
          </div>
        </div>

        <nav className="hotel-nav" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive ? "hotel-nav-link active" : "hotel-nav-link"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export function BookingStrip({ items, actionLabel, actionHref = "#", meta }) {
  return (
    <section className="booking-strip">
      <div className="page-container booking-strip-inner">
        <div className="booking-strip-grid">
          {items.map((item) => (
            <div className="booking-strip-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

        <div className="booking-strip-side">
          {meta ? <span className="booking-meta">{meta}</span> : null}
          {actionLabel ? (
            <Link href={actionHref} className="action-pill">
              {actionLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ title, centered = false }) {
  return (
    <h2 className={centered ? "section-title centered" : "section-title"}>
      {title}
    </h2>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-upper">
        <div className="page-container footer-brand-row">
          <div>
            <p className="footer-kicker">FORTUNA SUITES YOGYAKARTA</p>
            <div className="footer-links-grid">
              <Link href="/">Overview</Link>
              <Link href="/accommodations">Accommodations</Link>
              <Link href="/dining">Dining</Link>
              <Link href="/experiences">Experiences</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/events">Events</Link>
            </div>
          </div>
          <div className="footer-address">
            <p>JALAN RINGROAD UTARA, CONDONG CATUR, YOGYAKARTA, INDONESIA</p>
            <p>TEL: +62 227 4600 8888</p>
            <p>TOLL FREE: +62 0 800 140 1010</p>
          </div>
        </div>
      </div>

      <div className="footer-lower">
        <div className="page-container footer-lower-inner">
          <div className="footer-policy-links">
            <span>Privacy Center</span>
            <span>Terms of Use</span>
            <span>Program Terms & Conditions</span>
            <span>Digital Accessibility</span>
            <span>Careers</span>
            <span>Site Map</span>
          </div>
          <div className="footer-meta-row">
            <span>
              © 1996 - 2026 Fortuna Hospitality Group. All rights reserved.
            </span>
            <span>English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
