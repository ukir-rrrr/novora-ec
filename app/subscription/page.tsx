import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { categories } from "@/lib/data/categories";
import { subscriptionBenefits, subscriptionFaqs, getSubscriptionPickupProducts } from "@/lib/data/subscription";

export const metadata: Metadata = {
  title: "定期便 | NOVORA",
  description:
    "NOVORAの定期便・定期お届けサービスのご案内。サロン品質のスキンケア・メイク・ヘア&ボディケアを、お好きなペースでお届けします。",
};

export default function SubscriptionPage() {
  const pickupProducts = getSubscriptionPickupProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* ヒーロー（文字は画像の外に置く） */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-10">
          <SectionHeading
            as="h1"
            eyebrow="Subscription"
            title="定期便・定期お届けサービス"
            description="いつも使うアイテムを、切らすことなく決まったペースでお届け。毎日のケアを続けやすくするNOVORAの定期便です。"
          />
        </div>

        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-base bg-surface">
          <Image
            src="/images/common/subscriptionV3.jpg"
            alt="NOVORA 定期便のご案内"
            fill
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* メリット */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 sm:mb-10">
          <SectionHeading eyebrow="Benefits" title="定期便のメリット" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {subscriptionBenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-base border border-accent-1 bg-surface px-6 py-6"
            >
              <h3 className="mb-2 text-base font-medium tracking-wide text-text">
                {benefit.title}
              </h3>
              <p className="text-sm leading-relaxed text-text/80">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 休止・解約の案内 */}
      <section className="mb-20 sm:mb-28">
        <div className="flex flex-col items-start gap-4 rounded-base border border-accent-1 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-2 text-base font-medium tracking-wide text-text">
              休止・解約はマイページから
            </h2>
            <p className="text-sm leading-relaxed text-text/70">
              お申し込み後の定期便は、マイページから休止・解約が可能です。お届けサイクルの変更もマイページで承っています。
            </p>
          </div>
          <Link
            href="/mypage"
            className="shrink-0 rounded-base border border-main px-6 py-3 text-sm font-medium tracking-wider text-main transition-colors hover:bg-main hover:text-accent-2"
          >
            マイページへ
          </Link>
        </div>
      </section>

      {/* ピックアップ商品 */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Pickup"
            title="定期便でおすすめのアイテム"
            description="スキンケア・メイクアップ・ヘア&ボディケアから、続けて使いたいアイテムをピックアップしました。"
          />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {pickupProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 sm:mb-10">
          <SectionHeading eyebrow="FAQ" title="定期便に関するよくあるご質問" />
        </div>
        <div className="flex flex-col gap-3">
          {subscriptionFaqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-base border border-accent-1 px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-sm font-medium text-text marker:content-none">
                <span className="flex items-start justify-between gap-4">
                  <span>Q. {faq.question}</span>
                  <span className="shrink-0 text-gold transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-text/70">A. {faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="rounded-base bg-surface px-6 py-12 text-center sm:py-16">
          <SectionHeading
            align="center"
            eyebrow="Shop"
            title="お気に入りのアイテムを、定期便で"
            description="気になる商品の詳細ページからご購入いただけます。まずはカテゴリから探してみましょう。"
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="rounded-base border border-main px-6 py-3 text-sm font-medium tracking-wider text-main transition-colors hover:bg-main hover:text-accent-2"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
