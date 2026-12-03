import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { privacySections } from "@/lib/data/policies";

export const metadata: Metadata = {
  title: "プライバシーポリシー | NOVORA",
  description: "NOVORAにおける個人情報の取扱いについての方針です。",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Privacy Policy"
          title="プライバシーポリシー"
          description="NOVORA（以下「当サイト」）は、お客様の個人情報の保護に努めています。"
        />
      </div>

      <div className="flex flex-col gap-8">
        {privacySections.map((section) => (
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

      <div className="mt-12 text-sm">
        <Link
          href="/contact"
          className="font-medium text-main underline-offset-4 hover:text-main-dark hover:underline"
        >
          お問い合わせはこちら →
        </Link>
      </div>
    </div>
  );
}
