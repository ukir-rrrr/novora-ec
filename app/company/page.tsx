import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { companyIntro, companyOverview, operator } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "会社概要 | NOVORA",
  description: `${operator.name}の会社概要・所在地・お問い合わせ先のご案内です。`,
};

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading as="h1" eyebrow="Company" title={companyIntro.title} />
        <p className="mt-6 whitespace-pre-line text-base font-medium leading-relaxed text-text">
          {companyIntro.lead}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text/70">{companyIntro.body}</p>
      </div>

      <div className="overflow-hidden rounded-base border border-accent-1">
        <dl>
          {companyOverview.map((field, index) => (
            <div
              key={field.label}
              className={`grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6 ${
                index !== companyOverview.length - 1 ? "border-b border-accent-1" : ""
              }`}
            >
              <dt className="text-xs font-medium text-text/70 sm:text-sm">
                {field.label}
              </dt>
              <dd className="text-sm text-text">{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/about"
          className="rounded-base border border-main px-6 py-3 text-sm font-medium tracking-wider text-main transition-colors hover:bg-main hover:text-accent-2"
        >
          About / Concept
        </Link>
        <Link
          href="/contact"
          className="rounded-base border border-accent-1 px-6 py-3 text-sm font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
        >
          お問い合わせ
        </Link>
      </div>
    </div>
  );
}
