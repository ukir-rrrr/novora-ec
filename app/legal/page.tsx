import type { Metadata } from "next";
import Link from "next/link";
import { legalRows } from "@/lib/data/policies";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | NOVORA",
  description: "特定商取引法に基づくNOVORAの表記事項です。",
};

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">LEGAL NOTICE</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">
          特定商取引法に基づく表記
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          特定商取引法に基づき、以下のとおり表記します。
        </p>
      </div>

      <div className="overflow-hidden rounded-base border border-accent-1 bg-accent-2">
        <dl>
          {legalRows.map((row, index) => (
            <div
              key={row.label}
              className={`grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6 ${
                index !== legalRows.length - 1 ? "border-b border-accent-1" : ""
              }`}
            >
              <dt className="text-xs font-medium text-text/60 sm:text-sm">{row.label}</dt>
              <dd className="text-sm leading-relaxed text-text">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="text-sm font-medium text-main underline-offset-2 hover:underline"
        >
          お問い合わせへ →
        </Link>
      </div>
    </div>
  );
}
