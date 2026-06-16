import Link from "next/link";
import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../components/chrome";
import {
  AmenityItem,
  ExperienceCard,
  FeatureBanner,
  ImageCard,
  InfoList,
  OfferCard,
  PillTabs,
  PromoCard,
  RoomPreviewCard,
} from "../components/ui";

const images = {
  hero: "/hero.png",
  deluxe: "/deluxe.jpg",
  roomTwin: "/twin.jpg",
  roomBalcony: "/balcony.jpg",

  restaurant: "/steak.jpg",
  dining2: "/grill.jpg",

  lobby:
    "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20092257-2176746b9b5eff07edfdb04fcb38465d.jpeg?_src=imagekit&tr=c-at_max,fo-auto,h-900,q-80,w-1400",
  pool: "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20092257-20a72836a9efa237f2896e18c6ede4b5.jpeg?_src=imagekit&tr=c-at_max,fo-auto,h-900,q-80,w-1400",
  common:
    "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20092257-1793a0a16c018676aa954f46324339fc.jpeg?_src=imagekit&tr=c-at_max,fo-auto,h-900,q-80,w-1400",
};

const roomPreviews = [
  {
    title: "Deluxe King Room",
    text: "Calm neutrals, warm lighting, and a lounge corner for slow mornings.",
    price: "From IDR 2,040,000",
    image: images.deluxe,
  },
  {
    title: "Executive Twin Room",
    text: "A bright room layout designed for family stays and business travel.",
    price: "From IDR 2,190,000",
    image: images.roomTwin,
  },
  {
    title: "Club Floor Suite",
    text: "Extra space, skyline views, and a private-feeling arrival experience.",
    price: "From IDR 3,950,000",
    image: images.roomBalcony,
  },
];

const offers = [
  {
    title: "Rest & Reset",
    caption: "Breakfast and late checkout",
    image: images.pool,
  },
  {
    title: "Steak & Wine",
    caption: "Dinner package for two",
    image: images.restaurant,
  },
  {
    title: "Grill & Grove",
    caption: "Weekend terrace dining",
    image: images.dining2,
  },
];

const amenities = [
  "Infinity Pool",
  "Wellness Spa",
  "24-hour Fitness",
  "Club Lounge",
  "Airport Transfer",
  "Event Ballroom",
  "Kids Activities",
  "All-day Dining",
];

export default function HomePage() {
  return (
    <main className="site-bg">
      <BrandUtilityBar />
      <HotelHeader />
      <BookingStrip
        items={[
          { label: "Stay Dates", value: "Tue, Jun 16  →  Wed, Jun 17" },
          { label: "Rooms & Guests", value: "1 Room, 1 Adult" },
          { label: "Special Rates", value: "Preferred Flexible Rate" },
        ]}
        actionLabel="View Rates"
        actionHref="/rates"
      />

      <section className="hero-shell">
        <div className="hero-media">
          <img src={images.hero} alt="Fortuna Suites exterior" />
          <div className="hero-gallery-chip">Gallery</div>
        </div>
      </section>

      <PageContainer>
        <section className="intro-block">
          <p className="eyebrow">Welcome to Fortuna Suites</p>
          <h1 className="hero-title">
            Modern 5-Star City Hotel Near Shopping, Dining, and Culture
          </h1>
          <p className="intro-copy">
            Designed as our own hospitality experience, Fortuna Suites blends
            warm service, calm interiors, and destination-style amenities into
            one refined city stay.
          </p>
        </section>

        <FeatureBanner
          eyebrow="Limited-Time Offer"
          title="Enjoy Complimentary Blue Elite Status"
          description="Unlock member pricing, welcome perks, and flexible benefits when you book directly."
          cta="Learn More"
        />

        <section className="section-space">
          <SectionTitle title="Rooms & Suites" />
          <div className="grid rooms-grid">
            {roomPreviews.map((room) => (
              <RoomPreviewCard key={room.title} {...room} />
            ))}
          </div>
        </section>

        <section className="section-space">
          <div className="section-title-row">
            <SectionTitle title="Offers & Packages" />
            <Link href="/rates" className="text-link">
              View all offers
            </Link>
          </div>
          <div className="grid offers-grid">
            {offers.map((offer) => (
              <OfferCard key={offer.title} {...offer} />
            ))}
          </div>
        </section>

        <section className="section-space">
          <p className="center-label">Featured Amenities On-Site</p>
          <div className="center-tabs">
            <PillTabs
              items={[
                "Property Amenities",
                "Dining",
                "Wellness",
                "Pool",
                "Events",
              ]}
            />
          </div>
          <div className="amenities-grid">
            {amenities.map((amenity) => (
              <AmenityItem key={amenity} label={amenity} />
            ))}
          </div>
        </section>

        <section className="section-space info-two-col">
          <div>
            <SectionTitle title="Hotel Information" />
            <InfoList
              items={[
                ["Check-in", "3:00 PM"],
                ["Check-out", "12:00 PM"],
                ["Front Desk", "Open 24/7"],
                ["Pet Policy", "Pets not allowed"],
                ["Parking", "Valet and self parking"],
                ["Airport Transfer", "Available upon request"],
              ]}
            />
          </div>
          <PromoCard
            eyebrow="What to Expect"
            title="Plan and Prepare for Your Stay"
            description="Simple arrival guidance, property highlights, and thoughtful extras for a smoother check-in."
            cta="Learn More"
          />
        </section>
      </PageContainer>

      <section className="dark-showcase">
        <PageContainer wide>
          <div className="showcase-layout">
            <div className="showcase-copy">
              <p className="eyebrow light">Fortuna Kitchen</p>
              <h2>
                Warm dining with open-kitchen energy and all-day favorites.
              </h2>
              <p>
                A flexible dining venue inspired by premium hotel restaurants,
                rebuilt in our own visual system.
              </p>
              <Link href="/rates" className="primary-button">
                Reserve
              </Link>
            </div>
            <div className="showcase-media">
              <img src={images.restaurant} alt="Dining area" />
            </div>
          </div>
        </PageContainer>
      </section>

      <PageContainer>
        <section className="section-space">
          <SectionTitle title="More Ways to Enjoy Your Stay" centered />
          <div className="center-tabs">
            <PillTabs
              items={["Spa", "Fitness", "Club", "Swimming"]}
              active="Spa"
            />
          </div>
          <ExperienceCard image={images.pool} />
        </section>

        <section className="section-space elevate-grid">
          <ImageCard
            image={images.lobby}
            eyebrow="Elevate Access"
            title="Fortuna Club Lounge"
            description="A private-feeling lounge with breakfast, evening refreshments, and quiet work areas."
            large
          />
          <div className="side-stack">
            <PromoCard
              eyebrow="Upgrade Your Stay"
              title="Club lounge access for added comfort"
              description="Flexible seating, curated snacks, and thoughtful details throughout the day."
              cta="Browse Rooms"
            />
            <PromoCard
              eyebrow="Member Benefits"
              title="Perks designed around direct booking"
              description="Better flexibility, smoother checkout, and preferred rates."
              cta="Learn More"
              subtle
            />
          </div>
        </section>

        <section className="section-space three-up-grid">
          <ImageCard
            image={images.common}
            title="Let Your Stay Take You Further"
            description="Spaces for gathering, unwinding, and meeting throughout the day."
          />
          <ImageCard
            image={images.restaurant}
            title="Food for Your Journey"
            description="Quick bites, coffee, and relaxed lounge seating for easy transitions."
          />
          <ImageCard
            image={images.roomTwin}
            title="Experience Signature Fortuna Calm"
            description="Soft materials, layered lighting, and restful bedroom styling."
          />
        </section>
      </PageContainer>

      <section className="dark-map-band">
        <PageContainer wide>
          <div className="map-layout">
            <div className="map-copy">
              <p className="eyebrow light">Getting Here</p>
              <h2>Fortuna Suites Yogyakarta</h2>
              <p>
                FortunaSuites Malioboro Yogyakarta, Jl. Dagen No.60,
                Sosromenduran, Gedong Tengen, Yogyakarta, Indonesia.
              </p>
              <ul className="simple-list light">
                <li>Nearby international airport</li>
                <li>Convenient city access</li>
                <li>On-site transportation support</li>
              </ul>
            </div>
            <div className="map-card">
              <iframe
                className="map-embed"
                title="FortunaSuites Malioboro Yogyakarta map"
                src="https://www.google.com/maps?q=FortunaSuites%20Malioboro%20Yogyakarta&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </PageContainer>
      </section>

      <PageContainer>
        <section className="faq-shell">
          <SectionTitle title="Property Details" />
          <div className="accordion-list">
            {[
              "General Information",
              "Accessibility Information",
              "Sustainability Information",
              "Frequently Asked Questions",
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
