import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
} from "../../components/chrome";
import { hotelImages } from "../../lib/site-data";

const gallerySections = [
  {
    title: "Hotel View",
    images: [hotelImages.pool, hotelImages.hero, hotelImages.lobby],
  },
  {
    title: "Guest Rooms",
    images: [
      hotelImages.roomTwin,
      hotelImages.roomBalcony,
      hotelImages.roomTwin,
      hotelImages.roomBalcony,
      hotelImages.roomTwin,
    ],
  },
  {
    title: "Suites",
    images: [
      hotelImages.roomBalcony,
      hotelImages.roomTwin,
      hotelImages.roomBalcony,
    ],
  },
  {
    title: "Dining",
    images: [
      hotelImages.restaurant,
      hotelImages.dining2,
      hotelImages.restaurant,
      hotelImages.dining2,
      hotelImages.restaurant,
      hotelImages.dining2,
    ],
  },
  {
    title: "Experiences",
    images: [hotelImages.pool, hotelImages.fitness, hotelImages.common],
  },
  {
    title: "Meetings & Events",
    images: [hotelImages.lobby, hotelImages.common, hotelImages.restaurant],
  },
];

export default function GalleryPage() {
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

      <PageContainer narrow>
        <section className="gallery-page">
          <p className="center-label">Photo Views</p>
          {gallerySections.map((section) => (
            <div className="gallery-section" key={section.title}>
              <h2 className="gallery-section-title">{section.title}</h2>
              <div className="gallery-grid">
                {section.images.map((image, index) => (
                  <div
                    className={
                      index % 5 === 0
                        ? "gallery-item gallery-item-large"
                        : "gallery-item"
                    }
                    key={`${section.title}-${index}`}
                  >
                    <img src={image} alt={`${section.title} ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </PageContainer>

      <Footer />
    </main>
  );
}
