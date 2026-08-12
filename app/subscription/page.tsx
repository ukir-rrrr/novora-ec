import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/data/categories";
import { subscriptionBenefits, subscriptionFaqs, getSubscriptionPickupProducts } from "@/lib/data/subscription";

export const metadata: Metadata = {
  title: "定期便 | NOVORA",
  description:
    "NOVORAの定期便・定期お届けサービスのご案内。いつもの化粧品やサプリメントを、お得な特典とともにお好きなペースでお届けします。",
};

export default function SubscriptionPage() {
  const pickupProducts = getSubscriptionPickupProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* ヒーロー */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs tracking-widest text-main">SUBSCRIPTION</p>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">定期便・定期お届けサービス</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">
            いつも使うスキンケアやサプリメントを、切らすことなく自動でお届け。
            続けやすさを大切にしたNOVORAの定期便で、日々のケアをもっと楽にしませんか。
          </p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-base bg-accent-1">
          <Image
            src="/images/common/subscriptionV1.jpg"
            alt="NOVORA 定期便のご案内"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* メリット */}
      <section className="mb-20 sm:mb-28">
        <h2 className="mb-8 text-xl font-semibold text-text sm:mb-10 sm:text-2xl">
          定期便のメリット
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {subscriptionBenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-base bg-accent-2 px-6 py-6 shadow-sm"
            >
              <h3 className="mb-2 text-base font-semibold text-main">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-text/80">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 休止・解約の案内 */}
      <section className="mb-20 sm:mb-28">
        <div className="flex flex-col items-start gap-4 rounded-base border border-accent-1 bg-accent-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-2 text-base font-semibold text-text">
              休止・解約はマイページから
            </h2>
            <p className="text-sm leading-relaxed text-text/70">
              お申し込み後の定期便は、マイページから休止・解約が可能です。お届けサイクルの変更もマイページで承っています。
            </p>
          </div>
          <Link
            href="/mypage"
            className="shrink-0 rounded-base border border-main px-5 py-2 text-sm text-main transition-colors hover:bg-main hover:text-accent-2"
          >
            マイページへ
          </Link>
        </div>
      </section>

      {/* ピックアップ商品 */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">定期便対象商品</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">
            定期便でのお申し込みがおすすめのアイテムをピックアップしました。商品ページで定期便のお申し込みが可能です。
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {pickupProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20 sm:mb-28">
        <h2 className="mb-8 text-xl font-semibold text-text sm:mb-10 sm:text-2xl">
          定期便に関するよくあるご質問
        </h2>
        <div className="flex flex-col gap-3">
          {subscriptionFaqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-base border border-accent-1 bg-accent-2 px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-sm font-medium text-text marker:content-none">
                <span className="flex items-start justify-between gap-4">
                  <span>Q. {faq.question}</span>
                  <span className="shrink-0 text-main transition-transform group-open:rotate-45">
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
        <div className="rounded-base bg-main px-6 py-10 text-center text-accent-2 sm:py-14">
          <h2 className="mb-3 text-lg font-semibold sm:text-xl">
            お気に入りのアイテムを、定期便で
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-accent-2/90">
            気になる商品の詳細ページから、都度購入・定期便をお選びいただけます。まずはカテゴリから商品を探してみましょう。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="rounded-base border border-accent-2 px-4 py-2 text-sm transition-colors hover:bg-accent-2 hover:text-main"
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
