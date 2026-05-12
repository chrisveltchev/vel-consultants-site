"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/borrowers", label: "Borrowers" },
  { href: "/referral-partners", label: "Referral Partners" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
      <div className="container-shell flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <div className="hidden text-[11px] leading-4 text-muted md:block">
            Capital Placement
            <br />
            & Deal Advisory
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${
                  active ? "text-primary" : "text-muted hover:text-primary"
                } font-medium`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-strong"
          >
            Submit a Deal
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md border border-line px-3 py-2 text-xs font-medium text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          Menu
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container-shell grid gap-2 py-4 text-sm">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-2 py-2 font-medium ${
                    active ? "bg-primary/10 text-primary" : "text-muted hover:text-primary"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-2 rounded-md bg-primary px-3 py-2 text-center font-medium text-white"
              onClick={() => setOpen(false)}
            >
              Submit a Deal
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
