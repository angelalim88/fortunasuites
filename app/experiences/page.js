import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../../components/chrome";
import { hotelImages } from "../../lib/site-data";

const outlets = [
  { title: "Fortuna Spa", image: hotelImages.common },
  { title: "Fitness Center", image: hotelImages.fitness },
  { title: "Kids Club", image: hotelImages.lobby },
  { title: "Infinity Pool", image: hotelImages.pool },
];

const nearbyThings = [
  "Prambanan Temple",
  "Taman Pintar Yogyakarta",
  "Malioboro Street",
  "Pakuwon Mall Jogja",
  "Merapi Golf",
  "De Wave Spa",
  "Westpro Jeep",
  "Gembira Loka Zoo",
];

export default function ExperiencesPage() {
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
        <img src={hotelImages.hero} alt="Explore Yogyakarta" />
      </section>

      <PageContainer>
        <section className="intro-block compact">
          <p className="eyebrow">Welcome to Fortuna Suites</p>
          <h1 className="page-title">Explore Yogyakarta from Fortuna Suites</h1>
        </section>

        <section className="section-space">
          <SectionTitle title="On-Site Outlets" />
          <div className="outlet-grid">
            {outlets.map((outlet) => (
              <article className="outlet-card" key={outlet.title}>
                <img src={outlet.image} alt={outlet.title} />
                <div className="outlet-overlay">
                  <h3>{outlet.title}</h3>
                  <button className="ghost-dark">Learn More</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-space nearby-things-shell">
          <p className="center-label">Nearby Things To Do</p>
          <div className="nearby-grid">
            {nearbyThings.map((thing, index) => (
              <article className="nearby-card" key={thing}>
                <p className="eyebrow">
                  {index % 3 === 0
                    ? "Area Sightseeing"
                    : "Family & Children's Activities"}
                </p>
                <h3>{thing}</h3>
                <p>
                  Popular local attraction with easy reach from Fortuna Suites
                  and flexible plans for couples or families.
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-space">
          <p className="center-label">Local Attractions</p>
          <div className="attraction-inline-list">
            {[
              "Borobudur Temple",
              "Prambanan Temple",
              "Malioboro Street",
              "Taman Sari Water Castle",
              "Merapi Volcano",
              "Pakuwon Mall Jogja",
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="faq-shell">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="accordion-list">
            {[
              "Does Fortuna Suites have a fitness center on site?",
              "Does Fortuna Suites have a pool on site?",
              "Does Fortuna Suites have an on-site spa?",
              "What are local attractions and things to do nearby?",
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
