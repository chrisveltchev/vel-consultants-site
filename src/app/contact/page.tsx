import { ContactForms } from "@/components/contact-forms";
import { PageHero } from "@/components/page-hero";

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact / Submit a Deal"
        title="Start with a structured inquiry."
        description="Use the borrower submission or referral partner inquiry form below. These frontend forms are prepared for future CRM and workflow integration."
      />

      <section className="section-pad">
        <div className="container-shell space-y-6">
          <ContactForms />
          <div className="rounded-lg border border-line bg-white p-4 text-xs leading-5 text-muted">
            <strong className="text-foreground">Compliance Note:</strong> VEL Consultants helps connect
            qualified borrowers with relevant capital sources. All opportunities are subject to review.
            This website does not constitute a commitment to lend or guarantee of approval.
          </div>
        </div>
      </section>
    </div>
  );
}
