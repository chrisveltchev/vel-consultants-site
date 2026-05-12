import Link from "next/link";
import { PageHero } from "@/components/page-hero";

const partnerTypes = [
  "Investor-friendly real estate agents",
  "Wholesalers and assignment-focused operators",
  "Attorneys and title professionals",
  "Mortgage brokers with investor spillover",
  "CPAs and investor ecosystem contacts",
];

export default function ReferralPartnersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Referral Partners"
        title="A professional capital placement partner for investor-focused relationships."
        description="VEL Consultants helps referral sources protect credibility by handling opportunities with a structured intake process, clear communication, and practical lender-fit discipline."
      />

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Who We Work With</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
              {partnerTypes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-white p-6">
            <h3 className="text-xl font-semibold">Why VEL Consultants Can Be Useful</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              <li>Structured intake that reduces confusion and delay</li>
              <li>Professional handling that reflects well on your brand</li>
              <li>Clear follow-up expectations for borrower and partner</li>
              <li>Relationship-based lender matching for relevant opportunities</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-white">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Submission Clarity",
              text: "VEL Consultants helps collect the right information early so opportunities are easier to evaluate.",
            },
            {
              title: "Professional Follow-Through",
              text: "We coordinate communication and next steps with a disciplined, relationship-first style.",
            },
            {
              title: "Relevant Deal Scope",
              text: "Investor-oriented, business-purpose real estate opportunities with practical timelines.",
            },
          ].map((card) => (
            <article key={card.title} className="rounded-xl border border-line p-5">
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <Link href="/contact" className="inline-block rounded-md bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-strong">
            Become a Referral Partner
          </Link>
        </div>
      </section>
    </div>
  );
}
