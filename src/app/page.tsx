import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <section className="border-b border-line bg-white">
        <div className="container-shell section-pad grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Florida-Based Capital Placement Advisory
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
              Business-purpose real estate deals, professionally prepared and matched.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted md:text-lg">
              VEL Consultants helps qualified borrowers organize opportunities, strengthen presentation,
              and connect with relevant private lender and capital sources through a relationship-driven
              process.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-strong">
                Submit a Deal
              </Link>
              <Link href="/referral-partners" className="rounded-md border border-line bg-white px-5 py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary">
                Partner With Us
              </Link>
            </div>
          </div>
          <div className="glass-panel overflow-hidden rounded-2xl">
            <Image
              src="/images/hero-grid.svg"
              alt="Structured capital placement workflow illustration"
              width={900}
              height={620}
              className="h-auto w-full"
              priority
            />
            <div className="border-t border-line/80 bg-white p-5">
              <h2 className="text-lg font-semibold text-foreground">Positioning Snapshot</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                <li>Business-purpose opportunities only</li>
                <li>Deal screening and lender-ready packaging</li>
                <li>Selective alignment with private capital channels</li>
                <li>Professional coordination through each next step</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-background py-5">
        <div className="container-shell grid gap-4 text-sm text-muted md:grid-cols-4">
          <p>Florida-focused market knowledge</p>
          <p>Business-purpose real estate opportunities</p>
          <p>Selective deal screening and structure</p>
          <p>Relationship-driven lender matching</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight">What We Do</h2>
            <p className="text-muted leading-7">
              VEL Consultants operates as a private money brokerage and intermediary. We help
              business-purpose borrowers prepare opportunities, package relevant details, and connect with
              private lender networks aligned with the deal profile.
            </p>
            <p className="text-muted leading-7">
              Every opportunity is reviewed on its own merits. Our role is to improve clarity, readiness,
              and lender fit so conversations can move efficiently.
            </p>
          </div>
          <div className="space-y-4 rounded-xl border border-line bg-white p-6">
            <h3 className="text-xl font-semibold">Who We Serve</h3>
            <ul className="space-y-2 text-sm leading-6 text-muted">
              <li>Real estate investors and value-add operators</li>
              <li>Bridge borrowers and time-sensitive transactions</li>
              <li>Landlords and portfolio operators</li>
              <li>Investor-focused agents, wholesalers, and attorneys</li>
              <li>Mortgage professionals with investor spillover</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-white">
        <div className="container-shell space-y-8">
          <h2 className="text-3xl font-semibold tracking-tight">How It Works</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              "Submit deal details",
              "Initial review and qualification",
              "Deal packaging and lender matching",
              "Coordinated communication and next steps",
            ].map((item, index) => (
              <div key={item} className="hover-lift rounded-xl border border-line bg-background p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                  Step {index + 1}
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{item}</p>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/process-diagram.svg"
              alt="Five-stage process visualization"
              width={780}
              height={280}
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight">Why VEL Consultants?</h2>
            <ul className="space-y-2 text-sm leading-6 text-muted">
              <li>Organized and disciplined intake process</li>
              <li>Responsive communication across stakeholders</li>
              <li>Clear expectations and structured deal presentation</li>
              <li>Lender-fit mindset focused on realistic alignment</li>
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-white p-6">
            <h3 className="text-xl font-semibold">Referral Partners</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Investor-friendly agents, wholesalers, attorneys, and related professionals use VEL Consultants as a
              dependable connection point when clients need business-purpose capital solutions with a
              professional process.
            </p>
            <Link href="/referral-partners" className="mt-4 inline-block text-sm font-medium text-primary hover:text-primary-strong">
              Explore referral partnerships
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {[
                {
                  q: "Does VEL Consultants lend directly?",
                  a: "No. VEL Consultants is a brokerage and intermediary that helps qualified opportunities connect with relevant capital sources.",
                },
                {
                  q: "What opportunities are considered?",
                  a: "Business-purpose real estate opportunities only, subject to intake quality, fit, and lender interest.",
                },
                {
                  q: "Is approval guaranteed after submission?",
                  a: "No. Submission starts a review process and does not represent a lending commitment or guaranteed approval.",
                },
              ].map((item) => (
                <div key={item.q} className="rounded-lg border border-line p-4">
                  <h3 className="text-base font-semibold">{item.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-background p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Resource Placeholder</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Borrower Preparation Checklist</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Add your downloadable PDF here in a future iteration. This section is intentionally staged so
              CRM/form flows and intake SOPs can link to one central prep resource.
            </p>
            <button className="mt-5 cursor-not-allowed rounded-md border border-line px-4 py-2 text-sm font-medium text-muted">
              Download (Coming Soon)
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-primary py-16 text-white">
        <div className="container-shell flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Ready to start a conversation?</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/90">
              Submit an opportunity for review or connect as a referral partner. All opportunities are
              subject to review and fit assessment.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-md bg-white px-5 py-3 text-sm font-medium text-primary hover:bg-white/90">
              Submit a Deal
            </Link>
            <Link href="/contact" className="rounded-md border border-white/40 px-5 py-3 text-sm font-medium text-white hover:bg-white/10">
              Contact Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
