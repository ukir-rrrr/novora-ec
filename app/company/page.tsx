import type { Metadata } from "next";
import Link from "next/link";
import { companyIntro, companyOverview } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "会社概要 | NOVORA",
  description: "株式会社NOVORAの会社概要・所在地・お問い合わせ先のご案内です。",
};

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">COMPANY</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">{companyIntro.title}</h1>
        <p className="whitespace-pre-line text-sm font-medium text-main">{companyIntro.lead}</p>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">{companyIntro.body}</p>
      </div>

      <div className="overflow-hidden rounded-base border border-accent-1 bg-accent-2">
        <dl>
          {companyOverview.map((field, index) => (
            <div
              key={field.label}
              className={`grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6 ${
                index !== companyOverview.length - 1 ? "border-b border-accent-1" : ""
              }`}
            >
              <dt className="text-xs font-medium text-text/60 sm:text-sm">{field.label}</dt>
              <dd className="text-sm text-text">{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/about"
          className="rounded-base border border-main px-5 py-2 text-sm text-main transition-colors hover:bg-main hover:text-accent-2"
        >
          About / Concept
        </Link>
        <Link
          href="/contact"
          className="rounded-base border border-accent-1 bg-accent-2 px-5 py-2 text-sm text-text transition-colors hover:border-main hover:text-main"
        >
          お問い合わせ
        </Link>
      </div>
    </div>
  );
}
