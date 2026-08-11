import type { Metadata } from "next";
import Link from "next/link";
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
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">FAQ</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">よくあるご質問</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          お客様からよくいただくご質問をまとめました。解決しない場合はお問い合わせください。
        </p>
        <Link
          href="/guide"
          className="text-sm text-text/60 underline-offset-2 transition-colors hover:text-main hover:underline"
        >
          ← ご利用ガイドへ戻る
        </Link>
      </div>

      <div className="flex flex-col gap-12">
        {categories.map((category) => {
          const items = faqItems.filter((item) => item.category === category);
          return (
            <section key={category}>
              <h2 className="mb-4 text-lg font-semibold text-text">{category}</h2>
              <FaqList items={items} />
            </section>
          );
        })}
      </div>

      <div className="mt-12 rounded-base border border-accent-1 bg-accent-2 px-6 py-8 text-center">
        <p className="mb-4 text-sm text-text/70">お探しの回答が見つからない場合は、お気軽にご連絡ください。</p>
        <Link
          href="/contact"
          className="inline-block rounded-base bg-main px-5 py-2 text-sm font-semibold text-accent-2 transition-colors hover:bg-main-dark"
        >
          お問い合わせへ
        </Link>
      </div>
    </div>
  );
}
