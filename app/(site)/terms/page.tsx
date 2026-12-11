import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the High Health Global website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Use" lead="Last updated: December 2026" />
      <Container className="py-12">
        <div className="prose-hhg max-w-3xl">
          <p>
            By using this website you agree to these terms. This is a working
            draft to be reviewed by High Health Global&apos;s legal adviser
            before launch.
          </p>
          <h2>Business-to-business catalogue</h2>
          <p>
            This website is a catalogue for business buyers. It is not an online
            store. Listing a product is not an offer for sale; prices, minimum
            order quantities, lead times and terms are confirmed only in a
            written quotation.
          </p>
          <h2>Product information</h2>
          <p>
            Specifications are published when verified. Images may be
            illustrative. Buyers are responsible for confirming that an
            instrument is suitable and permitted for their intended use and
            market.
          </p>
          <h2>Regulatory status</h2>
          <p>
            Nothing on this website states or implies a certification,
            registration or approval unless it is explicitly identified with its
            scope and validity. Please request documents from us directly.
          </p>
          <h2>Acceptable use</h2>
          <p>
            You agree not to misuse the website, submit false or malicious
            content, or attempt to disrupt its operation.
          </p>
          <h2>Liability</h2>
          <p>
            The website is provided as is. To the extent permitted by law,
            High Health Global is not liable for losses arising from use of
            the website content.
          </p>
        </div>
      </Container>
    </>
  );
}
