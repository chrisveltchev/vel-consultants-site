import { PageHero } from "@/components/page-hero";

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About VEL Consultants"
        title="A structured brokerage approach to business-purpose real estate opportunities."
        description="VEL Consultants was built to bring better organization, communication, and lender-fit discipline to private capital placement conversations."
      />

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">What VEL Consultants Is</h2>
            <p className="text-sm leading-7 text-muted">
              VEL Consultants is a Florida-based private money brokerage and capital placement advisory
              business. We help prepare and present investor-focused opportunities to relevant private
              lenders and capital sources.
            </p>
            <p className="text-sm leading-7 text-muted">
              VEL Consultants is not a direct lender. We do not issue lending commitments and do not provide consumer
              mortgage services.
            </p>
          </div>
          <div className="space-y-4 rounded-xl border border-line bg-white p-6">
            <h3 className="text-xl font-semibold">Why It Exists</h3>
            <p className="text-sm leading-7 text-muted">
              Many opportunities miss momentum because information arrives fragmented or incomplete. VEL Consultants
              exists to create cleaner submissions, practical qualification steps, and stronger coordination
              between borrowers, referral partners, and capital sources.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-white">
        <div className="container-shell space-y-8">
          <h2 className="text-2xl font-semibold tracking-tight">Team</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-line p-5">
              <h3 className="text-lg font-semibold">Svet</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-primary">Principal</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Senior relationship lead responsible for strategic oversight, partner trust, and long-term
                positioning.
              </p>
            </article>
            <article className="rounded-xl border border-line p-5">
              <h3 className="text-lg font-semibold">Jordan</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-primary">Principal Operator</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Leads day-to-day deal flow and borrower/lender relationship management with a practical,
                execution-focused process.
              </p>
            </article>
            <article className="rounded-xl border border-line p-5">
              <h3 className="text-lg font-semibold">Chris</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-primary">Technical Setup Lead</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Supports website, systems, CRM structure, and workflow automation to strengthen operational
                consistency as VEL Consultants scales.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
