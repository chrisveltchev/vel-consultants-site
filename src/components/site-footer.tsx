import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-shell section-pad space-y-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <BrandLogo compact />
            <p className="text-sm leading-6 text-muted">
              Florida-focused capital placement support for business-purpose real estate opportunities.
              VEL Consultants screens, organizes, and presents qualified opportunities to relevant private capital sources.
            </p>
          </div>
          <div className="space-y-3">
            <div className="text-sm font-semibold uppercase tracking-wide text-foreground">Quick Links</div>
            <div className="grid gap-2 text-sm text-muted">
              <Link href="/borrowers" className="hover:text-primary">
                For Borrowers
              </Link>
              <Link href="/referral-partners" className="hover:text-primary">
                For Referral Partners
              </Link>
              <Link href="/how-it-works" className="hover:text-primary">
                Process Overview
              </Link>
              <Link href="/contact" className="hover:text-primary">
                Contact / Submit a Deal
              </Link>
            </div>
          </div>
          <div className="space-y-3">
            <div className="text-sm font-semibold uppercase tracking-wide text-foreground">Business Scope</div>
            <p className="text-sm leading-6 text-muted">
              Investor and business-purpose real estate opportunities only. VEL Consultants does not provide consumer
              mortgage services or owner-occupied home loan placements.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-background p-4 text-xs leading-5 text-muted">
          <strong className="text-foreground">Important Disclaimer:</strong> VEL Consultants is a brokerage
          and advisory intermediary. VEL Consultants is not a direct lender and does not make lending decisions. All
          opportunities are subject to review by independent capital sources. Nothing on this website
          constitutes a commitment to lend, guarantee of approval, or offer of credit.
        </div>

        <div className="text-xs text-muted">
          {new Date().getFullYear()} VEL Consultants. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
