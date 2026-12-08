import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/privacy-policy",
    title: "Privacy Policy",
    description: "How Pink Papaya Stays collects, uses and protects your personal information."
  });
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        meta={<>Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</>}
      />
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="pp-container">
          <Reveal y={20}>
            <div className="pp-prose mx-auto max-w-[760px]">
              <p>
                Pink Papaya Stays (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your privacy. This policy explains what
                personal information we collect when you use our website, why we collect it, and the choices you have.
              </p>

              <section>
                <h2>1. Information we collect</h2>
                <ul>
                  <li><strong>Details you give us</strong> when you send an enquiry, request a brochure, ask about interior design or register interest as a host: your name, email address, phone number, property location and any message or project details you choose to share.</li>
                  <li><strong>Booking details</strong> such as travel dates, number of guests and preferences, when you reserve a stay with our team.</li>
                  <li><strong>Technical information</strong> collected automatically, such as your browser type, device, pages visited and approximate location, through cookies and similar technologies.</li>
                </ul>
              </section>

              <section>
                <h2>2. How we use your information</h2>
                <ul>
                  <li>To respond to enquiries and send the brochures or information you request.</li>
                  <li>To arrange, confirm and manage your bookings and stays.</li>
                  <li>To assess and manage property partnerships and interior design projects.</li>
                  <li>To improve our website, homes and services.</li>
                  <li>To send updates about our stays, only where you have agreed to receive them.</li>
                  <li>To meet our legal, tax and regulatory obligations.</li>
                </ul>
              </section>

              <section>
                <h2>3. Sharing your information</h2>
                <p>
                  We do not sell your personal information. We share it only where needed to provide our services: with
                  property owners and on-ground staff for your stay, with service providers who host our website or send
                  our emails on our behalf, and with authorities where the law requires it.
                </p>
              </section>

              <section>
                <h2>4. Cookies</h2>
                <p>
                  We use cookies that are necessary for the website to work and, where enabled, cookies that help us
                  understand how visitors use the site. You can block or delete cookies in your browser settings; some
                  parts of the site may not work as intended without them.
                </p>
              </section>

              <section>
                <h2>5. How long we keep it</h2>
                <p>
                  We keep personal information only as long as needed for the purposes above, or as long as the law
                  requires, after which it is deleted or anonymised.
                </p>
              </section>

              <section>
                <h2>6. Keeping it safe</h2>
                <p>
                  We use reasonable technical and organisational measures to protect your information against loss,
                  misuse and unauthorised access. No method of transmission over the internet is completely secure,
                  however, so we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2>7. Your choices and rights</h2>
                <ul>
                  <li>Ask to see the personal information we hold about you.</li>
                  <li>Ask us to correct or update it.</li>
                  <li>Ask us to delete it, where we are not required to keep it.</li>
                  <li>Withdraw consent to marketing messages at any time.</li>
                </ul>
              </section>

              <section>
                <h2>8. Changes to this policy</h2>
                <p>
                  We may update this policy from time to time. The latest version will always be on this page, with the
                  date it was last updated.
                </p>
              </section>

              <section>
                <h2>9. Contact us</h2>
                <p>For any privacy questions or requests, please contact us at:</p>
                <div>
                  <p>Email: <a href="mailto:reservations@pinkpapayastays.com">reservations@pinkpapayastays.com</a></p>
                  <p>Phone: <a href="tel:+919226591522">+91 9226591522</a></p>
                  <p>Pink Papaya Stays, Vagator, North Goa, 403509</p>
                </div>
              </section>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
