import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function BorrowersPage() {
  return (
    <div>
      <PageHero
        eyebrow="For Borrowers"
        title="Prepare your opportunity for a serious, lender-ready review."
        description="VEL Consultants supports business-purpose borrowers by organizing submissions, clarifying strategy, and connecting qualified opportunities with relevant private capital channels."
      />

      <section className="section-pad">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="text-xl font-semibold">Good Fit</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              <li>Investment properties and business-purpose transactions</li>
              <li>Borrowers with a clear exit strategy and timeline</li>
              <li>Deals where documentation can be assembled quickly</li>
              <li>Operators looking for responsive communication</li>
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="text-xl font-semibold">Not a Fit</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              <li>Owner-occupied home loans and consumer mortgages</li>
              <li>Unclear use of funds or unsupported deal assumptions</li>
              <li>Opportunities with missing core details and no timeline</li>
              <li>Requests expecting guaranteed approval</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold">What Borrowers Should Have Ready</h3>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
              <li>Property details, entity information, and ownership structure</li>
              <li>Requested capital amount and use of funds</li>
              <li>Renovation plan, value rationale, and exit strategy</li>
              <li>Target timeline and key milestone dates</li>
              <li>Supporting documentation available for follow-up</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Process Overview</h3>
            <ol className="mt-4 space-y-2 text-sm leading-6 text-muted">
              <li>1. Intake submission and initial qualification review</li>
              <li>2. Document clarification and opportunity packaging</li>
              <li>3. Lender matching based on fit, structure, and timing</li>
              <li>4. Coordinated communication through next steps</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell rounded-xl border border-line bg-primary p-8 text-white">
          <h3 className="text-2xl font-semibold tracking-tight">Ready to submit your deal?</h3>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/90">
            Share your opportunity details and VEL Consultants will evaluate fit for potential placement discussions.
            All opportunities are subject to review.
          </p>
          <Link href="/contact" className="mt-5 inline-block rounded-md bg-white px-5 py-3 text-sm font-medium text-primary hover:bg-white/90">
            Start Submission
          </Link>
        </div>
      </section>
    </div>
  );
}
