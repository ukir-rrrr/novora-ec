import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import NewsCard from "@/components/NewsCard";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { brandStatement } from "@/lib/data/about";
import { categories } from "@/lib/data/categories";
import { getRecommendedProducts, salonSection, shoppingGuideItems } from "@/lib/data/home";
import { getLatestNews } from "@/lib/data/news";

export const metadata: Metadata = {
  title: "NOVORA | プロの確かさを、毎日の美しさに。",
  description:
    "サロン品質のスキンケア・メイクアップ・ヘア&ボディケア・美容機器を届けるビューティーセレクトショップ、NOVORA公式オンラインショップ。",
};

const bandClass = "py-20 sm:py-24 lg:py-28";
const containerClass = "mx-auto max-w-6xl px-4 sm:px-6";
const primaryButton =
  "inline-flex items-center justify-center rounded-base bg-main px-6 py-3 text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark";
const secondaryButton =
  "inline-flex items-center justify-center rounded-base border border-main px-6 py-3 text-sm font-medium tracking-wider text-main transition-colors hover:bg-main hover:text-accent-2";

export default function HomePage() {
  const recommendedProducts = getRecommendedProducts();
  const latestNews = getLatestNews(3);

  return (
    <>
      <HeroCarousel />

      {/* カテゴリから探す */}
      <section className={`bg-accent-2 ${bandClass}`}>
        <div className={containerClass}>
          <SectionHeading
            eyebrow="Category"
            title="カテゴリから探す"
            description="スキンケアから美容機器まで。目的に合わせてカテゴリから選べます。"
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group flex flex-col gap-3"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-base bg-surface">
                  <Image
                    src={category.bannerImage}
                    alt={category.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-sm uppercase tracking-[0.2em] text-gold">
                    {category.label}
                  </span>
                  <span className="text-sm text-text transition-colors group-hover:text-main sm:text-base">
                    {category.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* サロンの方へ */}
      <section className={`bg-surface ${bandClass}`}>
        <div className={`${containerClass} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16`}>
          <SectionHeading
            eyebrow={salonSection.eyebrow}
            title={salonSection.title}
            description={salonSection.description}
          />
          <div className="flex flex-col gap-8">
            <ul className="flex flex-col border-t border-accent-1">
              {salonSection.points.map((point) => (
                <li
                  key={point}
                  className="border-b border-accent-1 py-4 text-sm tracking-wide text-text"
                >
                  {point}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link href={salonSection.primaryCta.href} className={primaryButton}>
                {salonSection.primaryCta.label}
              </Link>
              <Link href={salonSection.secondaryCta.href} className={secondaryButton}>
                {salonSection.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ製品 */}
      <section className={`bg-accent-2 ${bandClass}`}>
        <div className={containerClass}>
          <SectionHeading
            eyebrow="Pick Up"
            title="おすすめ製品"
            description="NOVORAが自信を持っておすすめするピックアップアイテムです。"
            link={{ href: "/newarrival", label: "新着製品を見る" }}
          />
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-12 sm:gap-x-6 lg:grid-cols-4">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 定期便バナー */}
      <section className={`bg-surface ${bandClass}`}>
        <div className={`${containerClass} grid items-center gap-8 lg:grid-cols-2 lg:gap-16`}>
          <div className="relative aspect-[3/2] overflow-hidden rounded-base border border-accent-1 bg-surface">
            <Image
              src="/images/common/subscriptionV3.jpg"
              alt="NOVORA 定期便"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start gap-6">
            <SectionHeading
              eyebrow="Subscription"
              title="続けやすさを、定期便で"
              description="いつも使うアイテムを、お得な特典とともに自動でお届け。休止・解約もマイページからいつでも可能です。"
            />
            <Link href="/subscription" className={primaryButton}>
              定期便について見る
            </Link>
          </div>
        </div>
      </section>

      {/* ブランドコンセプト */}
      <section className={`bg-accent-2 ${bandClass}`}>
        <div className={`${containerClass} grid items-center gap-8 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex flex-col items-start gap-6 lg:order-1">
            <SectionHeading eyebrow="Concept" title={brandStatement.catchphrase.replace("\n", "")} />
            <p className="text-sm leading-loose text-text/70">{brandStatement.body}</p>
            <Link href="/about" className={secondaryButton}>
              コンセプトを読む
            </Link>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-base bg-surface">
            <Image
              src="/images/common/aboutV3.jpg"
              alt="NOVORAのブランドコンセプト"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* お知らせ */}
      <section className={`bg-surface ${bandClass}`}>
        <div className={containerClass}>
          <SectionHeading
            eyebrow="News"
            title="お知らせ"
            description="新商品・キャンペーン・メンテナンスなどの最新情報です。"
            link={{ href: "/news", label: "お知らせ一覧へ" }}
          />
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-6">
            {latestNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* ショッピングガイド */}
      <section className={`bg-accent-2 ${bandClass}`}>
        <div className={containerClass}>
          <SectionHeading
            eyebrow="Shopping Guide"
            title="ショッピングガイド"
            description="送料・お届け・お支払いについて、かんたんにご案内します。"
            link={{ href: "/guide", label: "ご利用ガイドへ" }}
          />
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-6">
            {shoppingGuideItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-base border border-accent-1 bg-accent-2 p-5 transition-colors hover:border-main sm:p-6"
              >
                <h3 className="mb-2 text-base font-medium text-text">{item.title}</h3>
                <p className="text-sm leading-relaxed text-text/80">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
