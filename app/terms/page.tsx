import type { Metadata } from "next";
import Link from "next/link";
import { termsSections } from "@/lib/data/policies";

export const metadata: Metadata = {
  title: "利用規約 | NOVORA",
  description: "NOVORAオンラインショップのご利用条件です。",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">TERMS OF USE</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">利用規約</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          NOVORAオンラインショップのご利用にあたっての条件を定めます。
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {termsSections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-base font-semibold text-text">{section.title}</h2>
            <div className="flex flex-col gap-3">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm leading-relaxed text-text/80">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-4 text-sm">
        <Link
          href="/privacy"
          className="font-medium text-main underline-offset-2 hover:underline"
        >
          プライバシーポリシー
        </Link>
        <Link
          href="/legal"
          className="font-medium text-main underline-offset-2 hover:underline"
        >
          特定商取引法に基づく表記
        </Link>
      </div>
    </div>
  );
}
