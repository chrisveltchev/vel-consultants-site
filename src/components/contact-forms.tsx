"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-foreground outline-none ring-primary/30 placeholder:text-muted/80 focus:ring-2";

export function ContactForms() {
  const [tab, setTab] = useState<"borrower" | "partner">("borrower");

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-lg border border-line bg-white p-1">
        <button
          onClick={() => setTab("borrower")}
          className={`rounded-md px-4 py-2 text-sm font-medium ${
            tab === "borrower" ? "bg-primary text-white" : "text-muted hover:text-foreground"
          }`}
          type="button"
        >
          Borrower Submission
        </button>
        <button
          onClick={() => setTab("partner")}
          className={`rounded-md px-4 py-2 text-sm font-medium ${
            tab === "partner" ? "bg-primary text-white" : "text-muted hover:text-foreground"
          }`}
          type="button"
        >
          Referral Partner Inquiry
        </button>
      </div>

      {tab === "borrower" ? (
        <form className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-2">
          <input className={inputClass} placeholder="Full Name" name="fullName" />
          <input className={inputClass} placeholder="Company / Entity Name" name="companyName" />
          <input className={inputClass} placeholder="Phone" name="phone" />
          <input className={inputClass} placeholder="Email" name="email" type="email" />
          <input className={`${inputClass} md:col-span-2`} placeholder="Property Address" name="propertyAddress" />
          <input className={inputClass} placeholder="Loan Amount Requested" name="loanAmount" />
          <input className={inputClass} placeholder="Use of Funds" name="useOfFunds" />
          <input className={inputClass} placeholder="Deal Type" name="dealType" />
          <input className={inputClass} placeholder="Timeline / Target Closing Date" name="timeline" />
          <textarea className={`${inputClass} min-h-28 md:col-span-2`} placeholder="Short Deal Summary" name="dealSummary" />
          <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-strong md:col-span-2 md:w-fit">
            Submit Opportunity
          </button>
        </form>
      ) : (
        <form className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-2">
          <input className={inputClass} placeholder="Full Name" name="fullName" />
          <input className={inputClass} placeholder="Company" name="company" />
          <input className={inputClass} placeholder="Phone" name="phone" />
          <input className={inputClass} placeholder="Email" name="email" type="email" />
          <input className={inputClass} placeholder="Role / Business Type" name="role" />
          <input className={inputClass} placeholder="How You Work with Investors" name="investorWork" />
          <textarea className={`${inputClass} min-h-28 md:col-span-2`} placeholder="Message" name="message" />
          <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-strong md:col-span-2 md:w-fit">
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
}
