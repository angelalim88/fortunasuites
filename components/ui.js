import Link from "next/link";

const checkoutRoomImage =
  "https://fosiahotels.com/wp-content/uploads/2025/10/IMG_1136-1.jpg";

export function FeatureBanner({ eyebrow, title, description, cta }) {
  return (
    <div className="feature-banner">
      <div className="promo-card-mark" />
      <div className="feature-banner-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <button className="action-pill">{cta}</button>
    </div>
  );
}

export function RoomPreviewCard({ image, title, text, price }) {
  return (
    <article className="room-preview-card">
      <img src={image} alt={title} />
      <div className="room-preview-body">
        <h3>{title}</h3>
        <p>{text}</p>
        <div className="room-preview-footer">
          <span>{price}</span>
          <Link href="/rates" className="action-pill">
            View Rates
          </Link>
        </div>
      </div>
    </article>
  );
}

export function OfferCard({ image, title, caption }) {
  return (
    <article className="offer-card">
      <img src={image} alt={title} />
      <div className="offer-overlay">
        <p>{title}</p>
        <span>{caption}</span>
      </div>
    </article>
  );
}

export function PillTabs({ items, active }) {
  return (
    <div className="pill-tabs">
      {items.map((item) => (
        <button
          className={item === active ? "pill-tab active" : "pill-tab"}
          key={item}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function AmenityItem({ label }) {
  return (
    <div className="amenity-item">
      <span className="amenity-icon">+</span>
      <span>{label}</span>
    </div>
  );
}

export function InfoList({ items }) {
  return (
    <div className="info-list">
      {items.map(([label, value]) => (
        <div className="info-row" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

export function PromoCard({
  eyebrow,
  title,
  description,
  cta,
  subtle = false,
}) {
  return (
    <article className={subtle ? "promo-card subtle" : "promo-card"}>
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link
        href="/checkout"
        className={subtle ? "ghost-link" : "primary-button"}
      >
        {cta}
      </Link>
    </article>
  );
}

export function ExperienceCard({ image }) {
  return (
    <div className="experience-card">
      <img src={image} alt="Fortuna Suites facility" />
      <div className="experience-copy">
        <p className="eyebrow">Wellness</p>
        <h3>Fortuna Spa</h3>
        <p>
          Treatment rooms, layered wood tones, and restorative amenities
          interpreted in a fresh clone-friendly component layout.
        </p>
        <a className="ghost-link">Learn More</a>
      </div>
    </div>
  );
}

export function ImageCard({
  image,
  eyebrow,
  title,
  description,
  large = false,
}) {
  return (
    <article className={large ? "image-card large" : "image-card"}>
      <img src={image} alt={title} />
      <div className="image-card-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export function FilterChip({ label }) {
  return <button className="filter-chip">{label}</button>;
}

export function RateRoomCard({
  image,
  title,
  memberRate,
  flexibleRate,
  featured = false,
}) {
  return (
    <article
      className={featured ? "rate-room-card featured" : "rate-room-card"}
    >
      <div className="rate-room-media">
        <img src={image} alt={title} />
      </div>
      <div className="rate-room-copy">
        <div className="rate-room-head">
          <h3>{title}</h3>
          <a className="ghost-link">Room Details</a>
        </div>

        <div className="rate-lines">
          <div className="rate-line">
            <div>
              <strong>Member Flexible Rate</strong>
              <span>Rate Details</span>
            </div>
            <div className="rate-price">
              <strong>{memberRate}</strong>
              <span>IDR / Night</span>
            </div>
            <Link href="/checkout" className="select-button">
              Select
            </Link>
          </div>

          <div className="rate-line">
            <div>
              <strong>Flexible Rate</strong>
              <span>Rate Details</span>
            </div>
            <div className="rate-price">
              <strong>{flexibleRate}</strong>
              <span>IDR / Night</span>
            </div>
            <Link href="/checkout" className="select-button">
              Select
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function NoticeBar({ title, description, action, compact = false }) {
  return (
    <div className={compact ? "notice-bar compact" : "notice-bar"}>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {action ? <button className="secondary-button">{action}</button> : null}
    </div>
  );
}

export function FormCard({ title, subtitle, children }) {
  return (
    <section className="form-card">
      <div className="form-card-head">
        <h3>{title}</h3>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function PaymentFields() {
  return (
    <>
      <label className="checkbox-row radio-row">
        <input type="radio" defaultChecked name="payment" />
        <span>Pay Using Credit/Debit Card</span>
      </label>
      <div className="form-grid payment-grid">
        <label className="field">
          <span>Credit / Debit Card Number</span>
          <input type="text" />
        </label>
        <label className="field">
          <span>Expiration Month</span>
          <select>
            <option>Month</option>
          </select>
        </label>
        <label className="field">
          <span>Expiration Year</span>
          <select>
            <option>Year</option>
          </select>
        </label>
        <label className="field zip-field">
          <span>Billing Zip Code</span>
          <input type="text" />
        </label>
      </div>
      <div className="form-divider" />
      <div className="accordion-inline">Are you a travel agent?</div>
    </>
  );
}

export function BookingSummaryCard() {
  return (
    <aside className="booking-summary-card">
      <img src={checkoutRoomImage} alt="Selected room" />
      <div className="booking-summary-body">
        <h3>2 Double Beds, City View, Guest Room, Shower Only</h3>
        <a className="ghost-link">Room Details</a>
        <p>Tue, Jun 16, 2026 - Wed, Jun 17, 2026</p>
        <p>1 Room, 1 Adult</p>
        <a className="ghost-link">Member Flexible Rate</a>
        <div className="summary-edit">Edit Stay Details</div>
        <div className="summary-total">
          <span>Summary of Charges</span>
          <strong>2,471,425.00</strong>
          <small>IDR Subtotal</small>
        </div>
      </div>
    </aside>
  );
}
