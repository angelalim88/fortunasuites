import Link from "next/link";
import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../../components/chrome";
import { FilterChip, RateRoomCard } from "../../components/ui";

const roomImages = {
  twin: "https://fosiahotels.com/wp-content/uploads/2025/10/IMG_1136-1.jpg",
  balcony:
    "https://fosiahotels.com/wp-content/uploads/2025/10/IMG_1071-1-1.jpg",
};

const rooms = [
  {
    image: roomImages.twin,
    title: "2 Double Beds, City View, Guest Room",
    memberRate: "2,042,500",
    flexibleRate: "2,150,000",
  },
  {
    image: roomImages.balcony,
    title: "1 King Bed, City View, Guest Room",
    memberRate: "2,090,000",
    flexibleRate: "2,200,000",
  },
  {
    image: roomImages.twin,
    title: "2 Double Beds, Pool View, Guest Room",
    memberRate: "2,166,000",
    flexibleRate: "2,280,000",
  },
  {
    image: roomImages.balcony,
    title: "1 King Bed, Pool View, Guest Room",
    memberRate: "2,213,500",
    flexibleRate: "2,330,000",
  },
  {
    image: roomImages.twin,
    title: "2 Double Beds, City View, Club Access, Guest Room",
    memberRate: "2,707,500",
    flexibleRate: "2,850,000",
  },
  {
    image: roomImages.balcony,
    title: "1 King Bed, Pool View, Club Access, Suite",
    memberRate: "4,303,500",
    flexibleRate: "4,530,000",
  },
];

export default function RatesPage() {
  return (
    <main className="site-bg">
      <BrandUtilityBar />
      <HotelHeader />
      <BookingStrip
        items={[
          { label: "Stay Dates", value: "Tue, Jun 16  →  Wed, Jun 17" },
          { label: "Rooms & Guests", value: "1 Room, 1 Guest" },
          { label: "Special Rates", value: "Lowest Regular Rate" },
        ]}
      />

      <PageContainer narrow>
        <section className="section-space rates-hero">
          <SectionTitle title="Select a Room and Rate" />
          <div className="subtabs">
            <button className="subtab active">Standard Rates</button>
            <button className="subtab">Deals and Packages</button>
          </div>

          <div className="rates-panel">
            <div className="filter-bar">
              <div className="filter-chip-row">
                <FilterChip label="All Filters" />
                <FilterChip label="Accessibility" />
                <FilterChip label="Bed Type" />
              </div>
              <div className="filter-meta">
                <label className="checkbox-inline">
                  <input type="checkbox" /> Show with taxes and fees
                </label>
                <span>IDR</span>
              </div>
            </div>

            <p className="available-text">9 Room Types Available</p>

            <div className="stack gap-24">
              <div>
                <h3 className="stack-title">Currently Selected Room</h3>
                <RateRoomCard {...rooms[0]} featured />
              </div>
              <div>
                <h3 className="stack-title">Other Available Room(s)</h3>
                <div className="stack gap-18">
                  {rooms.slice(1).map((room) => (
                    <RateRoomCard key={room.title} {...room} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rates-cta-row">
            <Link href="/" className="ghost-link">
              Back to overview
            </Link>
            <Link href="/checkout" className="primary-button dark">
              Continue to Checkout
            </Link>
          </div>
        </section>
      </PageContainer>

      <Footer />
    </main>
  );
}
