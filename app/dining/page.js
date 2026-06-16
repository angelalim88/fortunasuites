import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../../components/chrome";
import { hotelImages } from "../../lib/site-data";

const venues = [
  {
    title: "Fortuna Kitchen",
    type: "International",
    image: hotelImages.restaurant,
    text: "An all-day dining restaurant with warm lighting, live stations, and a comfortable atmosphere for breakfast through dinner.",
    hours: "6:00 AM - 10:30 PM",
  },
  {
    title: "Soiree Lounge & Grill",
    type: "Steakhouse",
    image: hotelImages.dining2,
    text: "A moody dinner venue with cocktails, grilled favorites, and a polished evening setting.",
    hours: "12:00 PM - 11:00 PM",
  },
  {
    title: "The Lounge",
    type: "Lobby Bar",
    image: hotelImages.lobby,
    text: "Relaxed seating, city views, and a lighter menu for coffee, snacks, and evening drinks.",
    hours: "8:00 AM - 1:00 AM",
  },
];

const nearbyDining = [
  "Gudeg Wong Restaurant",
  "Gudeg Yu Djum",
  "The Duck King",
  "Mediterranea Restaurant",
  "Sasanti Restaurant",
  "Bale Raos",
];

export default function DiningPage() {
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

      <section className="subpage-hero">
        <img src={hotelImages.dining2} alt="Dining at Fortuna Suites" />
      </section>

      <PageContainer narrow>
        <section className="intro-block compact">
          <p className="eyebrow">Dining at Fortuna Suites</p>
          <h1 className="page-title">
            Enjoy Food and Drinks Offered at Fortuna Suites
          </h1>
        </section>

        <section className="section-space stack gap-24">
          <p className="center-label">At This Hotel</p>
          {venues.map((venue) => (
            <article className="venue-card" key={venue.title}>
              <img src={venue.image} alt={venue.title} />
              <div className="venue-copy">
                <p className="eyebrow">{venue.type}</p>
                <h3>{venue.title}</h3>
                <p>{venue.text}</p>
                <div className="venue-meta">
                  <span>Everyday</span>
                  <strong>{venue.hours}</strong>
                </div>
                <button className="secondary-button">Book a Table</button>
              </div>
            </article>
          ))}
        </section>

        <section className="section-space">
          <p className="center-label">More Options Nearby</p>
          <div className="nearby-grid">
            {nearbyDining.map((place, index) => (
              <article className="nearby-card" key={place}>
                <p className="eyebrow">
                  {index % 2 === 0 ? "Indonesian" : "Other"}
                </p>
                <h3>{place}</h3>
                <p>
                  Well-loved local dining with casual dress code and convenient
                  access from the hotel.
                </p>
                <div className="nearby-lines">
                  <span>Open for lunch & dinner</span>
                  <span>Dress Code: Casual</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-shell">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="accordion-list">
            {[
              "What restaurants does Fortuna Suites have on property?",
              "Does Fortuna Suites offer room service?",
              "How do I book a table at one of the restaurants?",
              "Does Fortuna Suites offer breakfast?",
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
