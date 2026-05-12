import { PageHero } from "@/components/page-hero";

const steps = [
  {
    stage: "Stage 1",
    title: "Inquiry",
    description:
      "Borrower or referral partner submits core details so VEL Consultants can evaluate scope, timeline, and suitability.",
  },
  {
    stage: "Stage 2",
    title: "Screening",
    description:
      "Initial review focuses on opportunity profile, business purpose, and readiness for lender-facing conversations.",
  },
  {
    stage: "Stage 3",
    title: "Document Collection",
    description:
      "VEL Consultants organizes key information into a cleaner package that supports efficient lender evaluation.",
  },
  {
    stage: "Stage 4",
    title: "Lender Matching",
    description:
      "Opportunities are aligned with relevant private lenders and capital sources based on fit and strategy.",
  },
  {
    stage: "Stage 5",
    title: "Coordinated Next Steps",
    description:
      "VEL Consultants supports communication flow so participants remain aligned through decisioning and follow-up.",
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      <PageHero
        eyebrow="Process"
        title="A clean process designed for better deal communication."
        description="VEL Consultants applies a structured progression from intake through lender matching so opportunities can be reviewed with more clarity and less friction."
      />

      <section className="section-pad">
        <div className="container-shell space-y-4">
          {steps.map((step) => (
            <article key={step.title} className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[160px_1fr] md:items-start">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{step.stage}</div>
              <div>
                <h2 className="text-xl font-semibold">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
