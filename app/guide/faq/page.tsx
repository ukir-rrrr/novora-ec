import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import FaqList from "@/components/FaqList";
import { faqItems, getFaqCategories } from "@/lib/data/guide";

export const metadata: Metadata = {
  title: "よくあるご質問 | NOVORA",
  description:
    "ご注文・配送・お支払い・返品・定期便など、NOVORAに関するよくあるご質問と回答です。",
};

export default function GuideFaqPage() {
  const categories = getFaqCategories();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="FAQ"
          title="よくあるご質問"
          description="お客様からよくいただくご質問をまとめました。解決しない場合はお問い合わせください。"
        />
        <Link
          href="/guide"
          className="mt-4 inline-block text-sm text-text/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
        >
          &larr; ご利用ガイドへ戻る
        </Link>
      </div>

      <div className="flex flex-col gap-12">
        {categories.map((category) => {
          const items = faqItems.filter((item) => item.category === category);
          return (
            <section key={category}>
              <h2 className="mb-4 text-lg font-medium tracking-wide text-text">{category}</h2>
              <FaqList items={items} />
            </section>
          );
        })}
      </div>

      <div className="mt-12 rounded-base bg-surface px-6 py-10 text-center">
        <p className="mb-4 text-sm text-text/70">お探しの回答が見つからない場合は、お気軽にご連絡ください。</p>
        <Link
          href="/contact"
          className="inline-block rounded-base bg-main px-6 py-3 text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
        >
          お問い合わせへ
        </Link>
      </div>
    </div>
  );
}
