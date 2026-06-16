import {
  BookingStrip,
  BrandUtilityBar,
  Footer,
  HotelHeader,
  PageContainer,
  SectionTitle,
} from "../../components/chrome";
import {
  BookingSummaryCard,
  FormCard,
  NoticeBar,
  PaymentFields,
} from "../../components/ui";

export default function CheckoutPage() {
  return (
    <main className="site-bg">
      <BrandUtilityBar />
      <HotelHeader />
      <BookingStrip
        items={[
          {
            label: "Stay Dates",
            value: "Tue, Jun 16, 2026  →  Wed, Jun 17, 2026",
          },
          { label: "Total Stay", value: "2,471,425.00 IDR" },
        ]}
        meta="Room(s) held for 14:23"
      />

      <PageContainer narrow>
        <section className="section-space checkout-shell">
          <NoticeBar
            title="Earn Points and Elite Status Faster"
            description="Access a richer booking experience with member benefits and direct-booking perks."
            action="Get Your Card"
          />

          <NoticeBar
            compact
            title="Congratulations, you're getting an exclusive member rate."
            description="Sign in or create a free account below to complete your booking."
          />

          <SectionTitle title="Complete Your Booking" />

          <div className="checkout-grid">
            <div className="stack gap-22">
              <FormCard
                title="Guest Information"
                subtitle="All fields are required unless otherwise stated."
              >
                <div className="form-grid two-col">
                  <label className="field">
                    <span>First Name</span>
                    <input type="text" />
                  </label>
                  <label className="field">
                    <span>Last Name</span>
                    <input type="text" />
                  </label>
                  <label className="field">
                    <span>Email Address</span>
                    <input type="email" />
                  </label>
                  <label className="field">
                    <span>Member Number</span>
                    <input type="text" placeholder="Optional" />
                  </label>
                </div>

                <label className="field">
                  <span>Mobile Phone</span>
                  <select>
                    <option>(+1) USA</option>
                    <option>(+62) Indonesia</option>
                  </select>
                </label>

                <p className="field-note">
                  By providing your phone number, you agree that we may contact
                  you via SMS regarding your stay.
                </p>

                <div className="form-grid two-col">
                  <label className="field">
                    <span>Country/Region</span>
                    <select>
                      <option>USA</option>
                      <option>Indonesia</option>
                    </select>
                  </label>
                  <div />
                  <label className="field">
                    <span>Address Line 1</span>
                    <input type="text" />
                  </label>
                  <label className="field">
                    <span>Address Line 2</span>
                    <input type="text" placeholder="Optional" />
                  </label>
                  <label className="field">
                    <span>City</span>
                    <input type="text" />
                  </label>
                  <label className="field">
                    <span>State/Province</span>
                    <select>
                      <option>Select State</option>
                    </select>
                  </label>
                  <label className="field zip-field">
                    <span>Zip Code</span>
                    <input type="text" />
                  </label>
                </div>
              </FormCard>

              <FormCard
                title="Payment Information"
                subtitle="A valid form of payment must be presented at check-in."
              >
                <PaymentFields />
              </FormCard>

              <div className="accordion-card">
                Room Requests and Accessibility
              </div>

              <FormCard
                title="Fortuna Circle Sign Up"
                subtitle="Join our member program for free."
              >
                <label className="checkbox-row">
                  <input type="checkbox" defaultChecked />
                  <span>Join the member program now for free</span>
                </label>
                <label className="field">
                  <span>Password</span>
                  <input type="password" />
                </label>
                <label className="field">
                  <span>Confirm Password</span>
                  <input type="password" />
                </label>
                <label className="checkbox-row">
                  <input type="checkbox" defaultChecked />
                  <span>Remember me on this device</span>
                </label>
                <label className="checkbox-row">
                  <input type="checkbox" defaultChecked />
                  <span>
                    Receive updates, promotions, and travel-related offers
                  </span>
                </label>
              </FormCard>

              <div className="policy-box">
                <h3>Cancellation policy</h3>
                <p>
                  You may cancel your reservation free of charge before the day
                  prior to arrival. After the deadline, the first night and
                  applicable taxes may be charged.
                </p>
                <button className="primary-button dark wide">Book now</button>
              </div>
            </div>

            <div>
              <BookingSummaryCard />
            </div>
          </div>
        </section>
      </PageContainer>

      <Footer />
    </main>
  );
}
