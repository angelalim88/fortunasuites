import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../../components/chrome";
import { hotelImages } from "../../lib/site-data";

const eventStats = [
  ["10", "Event Rooms"],
  ["2692 SQ MT", "Total Event Space"],
  ["1960", "Capacity Largest Space"],
  ["10", "Breakout Rooms"],
];

export default function EventsPage() {
  return (
    <main className="site-bg">
      <BrandUtilityBar />
      <HotelHeader />
      <BookingStrip
        items={[
          { label: "Stay Dates", value: "Tue, Jun 16  →  Wed, Jun 17" },
          { label: "Rooms & Guests", value: "1 Room, 1 Adult" },
          { label: "Special Rates", value: "Lowest Regular Rate" },
        ]}
        actionLabel="View Rates"
        actionHref="/rates"
      />

      <section className="subpage-hero tall">
        <img src={hotelImages.lobby} alt="Fortuna events space" />
      </section>

      <section className="events-band">
        <PageContainer>
          <p className="eyebrow light">Events</p>
          <h1 className="page-title light">
            Start Planning Your Meetings or Events Here
          </h1>
          <p className="events-subcopy">
            Tell us about your event, then we will contact you and plan it
            together.
          </p>
          <button className="secondary-button light-button">
            Start Your Plan Here
          </button>
        </PageContainer>
      </section>

      <PageContainer>
        <section className="stats-grid">
          {eventStats.map(([value, label]) => (
            <div className="stat-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="section-space">
          <img
            className="feature-wide-image"
            src={hotelImages.common}
            alt="Meeting and events hall"
          />
          <div className="center-copy-block">
            <SectionTitle title="Meeting and Events" centered />
            <p>
              Select from 11 versatile meeting rooms with flexible layouts for
              conferences and social events.
            </p>
          </div>
        </section>

        <section className="section-space">
          <img
            className="feature-wide-image"
            src={hotelImages.restaurant}
            alt="Wedding occasion setup"
          />
          <div className="center-copy-block">
            <SectionTitle title="Weddings and Occasions" centered />
            <p>
              Host receptions, wedding dinners, and social gatherings in refined
              indoor spaces.
            </p>
          </div>
        </section>

        <section className="dark-promo-banner">
          <img src={hotelImages.lobby} alt="Rewarding travel" />
          <div>
            <p className="eyebrow light">Fortuna Circle</p>
            <h3>Rewarding Travel from Start to Finish</h3>
            <p>
              Earn points and enjoy event-friendly benefits when your guests
              book directly.
            </p>
            <button className="primary-button">
              See how we're rewarding events
            </button>
          </div>
        </section>

        <section className="faq-shell">
          <SectionTitle title="Event Services" />
          <div className="accordion-list">
            {[
              "Floor Plans",
              "Capacity Chart",
              "Room Set-Up Examples",
              "Equipment and Services",
              "Event Safety Information",
            ].map((item) => (
              <div className="accordion-row" key={item}>
                <span>{item}</span>
                <span>+</span>
              </div>
            ))}
          </div>
        </section>

        <section className="faq-shell top-gap-0">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="accordion-list">
            {[
              "How many event rooms does Fortuna Suites have?",
              "What is the largest capacity event room?",
              "Does Fortuna Suites provide wedding services?",
              "How do I book a meeting or event?",
            ].map((item) => (
              <div className="accordion-row" key={item}>
                <span>{item}</span>
                <span>+</span>
              </div>
            ))}
          </div>
        </section>
      </PageContainer>

      <Footer />
    </main>
  );
}
