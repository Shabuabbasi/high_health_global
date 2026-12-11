import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How High Health Global collects and uses information submitted through quotation and enquiry forms.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" lead="Last updated: December 2026" />
      <Container className="py-12">
        <div className="prose-hhg max-w-3xl">
          <p>
            This policy explains what information High Health Global collects
            through this website and how it is used. It is a working draft and
            should be reviewed by High Health Global&apos;s legal adviser before
            launch.
          </p>
          <h2>Information we collect</h2>
          <ul>
            <li>
              Details you submit in RFQ, OEM and contact forms: name, company,
              business email, country, buyer type, product selections,
              quantities, notes, and any file you attach.
            </li>
            <li>
              Basic technical data such as a hashed IP address, used only to
              limit spam and abuse.
            </li>
            <li>
              Your RFQ basket is stored in your browser (local storage) so it
              persists between visits. It is not sent to us until you submit.
            </li>
            <li>
              If analytics is enabled, anonymised usage data is collected via
              Google Analytics 4.
            </li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To prepare and send quotations and respond to enquiries.</li>
            <li>To send you an acknowledgement of your submission.</li>
            <li>To maintain the security and performance of the website.</li>
          </ul>
          <h2>Sharing</h2>
          <p>
            We do not sell personal information. Submissions may be processed by
            service providers that deliver email and hosting on our behalf.
          </p>
          <h2>Retention and your rights</h2>
          <p>
            We keep enquiry records for as long as needed to handle the
            enquiry and for legitimate business records. You may ask us to
            access, correct or delete your information by contacting us through
            the Contact page.
          </p>
        </div>
      </Container>
    </>
  );
}
