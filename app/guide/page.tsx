import type { Metadata } from "next";
import Link from "next/link";
import { guideSections } from "@/lib/data/guide";

export const metadata: Metadata = {
  title: "ご利用ガイド | NOVORA",
  description:
    "NOVORAのご注文方法、お支払い、送料・お届け、返品、定期便についてのご利用ガイドです。",
};

export default function GuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">GUIDE</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">ご利用ガイド</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          ご注文からお届け・返品まで、NOVORAのご利用方法をご案内します。
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {guideSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="rounded-base border border-accent-1 bg-accent-2 px-6 py-8"
          >
            <h2 className="mb-4 text-lg font-semibold text-text">{section.title}</h2>
            <div className="flex flex-col gap-3">
              {section.body.map((paragraph, index) => (
                <p key={index} className="text-sm leading-relaxed text-text/80">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.id === "subscription" && (
              <Link
                href="/subscription"
                className="mt-4 inline-block text-sm font-medium text-main underline-offset-2 hover:underline"
              >
                定期便の詳細を見る →
              </Link>
            )}
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-4 text-sm">
        <Link
          href="/guide/faq"
          className="rounded-base border border-main px-5 py-2 text-main transition-colors hover:bg-main hover:text-accent-2"
        >
          よくあるご質問へ
        </Link>
        <Link
          href="/contact"
          className="rounded-base border border-accent-1 bg-accent-2 px-5 py-2 text-text transition-colors hover:border-main hover:text-main"
        >
          お問い合わせへ
        </Link>
      </div>
    </div>
  );
}
