import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../../components/chrome";
import {
  ImageCard,
  PillTabs,
  PromoCard,
  RoomPreviewCard,
} from "../../components/ui";
import { hotelImages } from "../../lib/site-data";

const rooms = [
  {
    title: "Deluxe Guest Room",
    text: "1 King bed, city view",
    price: "View Rates",
    image: hotelImages.roomTwin,
  },
  {
    title: "Deluxe Guest Room",
    text: "2 Double beds, city view",
    price: "View Rates",
    image: hotelImages.roomTwin,
  },
  {
    title: "M Club Lounge Access",
    text: "1 King bed, high floor",
    price: "View Rates",
    image: hotelImages.roomBalcony,
  },
  {
    title: "Junior Suite",
    text: "1 King bed, corner room",
    price: "View Rates",
    image: hotelImages.roomBalcony,
  },
  {
    title: "Executive Suite",
    text: "Spacious suite with sitting area",
    price: "View Rates",
    image: hotelImages.roomTwin,
  },
  {
    title: "Presidential Suite",
    text: "Panoramic city outlook",
    price: "View Rates",
    image: hotelImages.roomBalcony,
  },
];

export default function AccommodationsPage() {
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
        <img src={hotelImages.roomTwin} alt="Fortuna Suites room" />
      </section>

      <PageContainer>
        <section className="intro-block compact">
          <p className="eyebrow">Welcome to Fortuna Suites</p>
          <h1 className="page-title">
            Spacious Yogyakarta Hotel Rooms at Fortuna Suites
          </h1>
          <div className="benefit-row">
            <div className="benefit-card">
              <p>Soothe jet lag in rooms with bedding and modern bathrooms.</p>
            </div>
            <div className="benefit-card">
              <p>
                Upgrade to club access for lounge entry and extra amenities.
              </p>
            </div>
            <div className="benefit-card">
              <p>
                Unwind in rooms featuring flexible layouts and a restful
                palette.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space">
          <p className="center-label">Member Offer</p>
          <SectionTitle
            title="Save Now with a Fortuna Circle Member Rate"
            centered
          />
          <div className="center-tabs">
            <PillTabs
              items={["All Rooms", "Accessible Rooms"]}
              active="All Rooms"
            />
          </div>
          <div className="grid rooms-grid">
            {rooms.map((room) => (
              <RoomPreviewCard key={room.title + room.text} {...room} />
            ))}
          </div>
        </section>

        <section className="section-space elevate-grid">
          <ImageCard
            image={hotelImages.lobby}
            eyebrow="Elevate Your Stay"
            title="Fortuna Club Lounge"
            description="A quiet place for breakfast, evening snacks, and a more private arrival experience."
            large
          />
          <PromoCard
            eyebrow="Executive Access"
            title="Exclusive comfort above the standard stay"
            description="Add lounge access and enjoy a more premium rhythm during your visit."
            cta="Learn More"
          />
        </section>

        <section className="faq-shell">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="accordion-list">
            {[
              "Do the rooms at Fortuna Suites have a work space?",
              "What is the largest occupancy room offered?",
              "Are rollaway beds permitted in any rooms?",
              "Do the rooms at Fortuna Suites have dryers?",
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
