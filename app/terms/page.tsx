import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { termsSections } from "@/lib/data/policies";

export const metadata: Metadata = {
  title: "利用規約 | NOVORA",
  description: "NOVORAオンラインショップのご利用条件です。",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Terms"
          title="利用規約"
          description="NOVORAオンラインショップのご利用にあたっての条件を定めます。"
        />
      </div>

      <div className="flex flex-col gap-8">
        {termsSections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-base font-medium tracking-wide text-text">{section.title}</h2>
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
          className="font-medium text-main underline-offset-4 hover:text-main-dark hover:underline"
        >
          プライバシーポリシー
        </Link>
        <Link
          href="/legal"
          className="font-medium text-main underline-offset-4 hover:text-main-dark hover:underline"
        >
          特定商取引法に基づく表記
        </Link>
      </div>
    </div>
  );
}
