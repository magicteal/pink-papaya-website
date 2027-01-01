import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/cancellation-and-refund-policy",
    title: "Cancellation & Refund Policy",
    description: "Cancellation windows, refunds and date changes for Pink Papaya Stays bookings."
  });
}

export default function CancellationPolicyPage() {
  return (
    <>
      <PageHeader
        title="Cancellation & Refund Policy"
        meta={<>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</>}
      />
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="pp-container">
          <Reveal y={20}>

          <div className="pp-prose mx-auto max-w-[760px]">
            <p>
              We understand that plans can change. This policy outlines the procedures for cancelling your reservation and the conditions for receiving a refund.
            </p>

            <section>
              <h2>1. Standard Cancellation</h2>
              <ul>
                <li><strong>Full Refund:</strong> Cancellations made more than 14 days prior to the check-in date will receive a 100% refund.</li>
                <li><strong>Partial Refund:</strong> Cancellations made between 7 and 14 days prior to check-in will receive a 50% refund.</li>
                <li><strong>No Refund:</strong> Cancellations made less than 7 days before the check-in date are not eligible for a refund.</li>
              </ul>
            </section>

            <section>
              <h2>2. How to Cancel</h2>
              <p>
                To cancel your reservation, please contact our support team via email at{" "}
                <a href="mailto:reservations@pinkpapayastays.com" className="text-[var(--color-papaya)] underline underline-offset-2 hover:opacity-80">reservations@pinkpapayastays.com</a> or call us at +91 9226591522 with your booking details.
              </p>
            </section>

            <section>
              <h2>3. No-Shows</h2>
              <p>
                If you do not arrive for your reservation and do not cancel in advance, you will be charged for the full amount of the stay, and no refund will be issued.
              </p>
            </section>

            <section>
              <h2>4. Refund Processing</h2>
              <p>
                Refunds will be processed within 5-7 business days to the original method of payment.
              </p>
            </section>

            <section>
              <h2>5. Special Circumstances</h2>
              <p>
                We may consider exceptions to this policy in cases of documented emergencies. Please contact us to discuss your situation.
              </p>
            </section>
          </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
