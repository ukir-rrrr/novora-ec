import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import NewsCard from "@/components/NewsCard";
import ProductCard from "@/components/ProductCard";
import RankingProductCard from "@/components/RankingProductCard";
import { brandStatement } from "@/lib/data/about";
import { categories } from "@/lib/data/categories";
import {
  categoryBannerImages,
  getRecommendedProducts,
  shoppingGuideItems,
} from "@/lib/data/home";
import { getLatestNews } from "@/lib/data/news";
import { getRankingProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "NOVORA | 自然の力で、わたしをアップデートする。",
  description:
    "国産・自然由来原料を軸にしたスキンケア・インナーケア・ヘア&ボディ・アロマを届けるNOVORA公式オンラインショップ。",
};

export default function HomePage() {
  const rankingProducts = getRankingProducts(8);
  const recommendedProducts = getRecommendedProducts();
  const latestNews = getLatestNews(3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
      <HeroCarousel />

      {/* カテゴリ導線 */}
      <section className="mb-16 sm:mb-28">
        <div className="mb-6 flex flex-col gap-3 sm:mb-10">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">カテゴリから探す</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">
            スキンケアから香りまで。日々の習慣に合うアイテムをカテゴリから選べます。
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-base bg-accent-1"
            >
              <Image
                src={categoryBannerImages[category.slug]}
                alt={category.name}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-opacity duration-300 group-hover:opacity-90"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-text/50 to-transparent p-3 sm:p-4">
                <span className="text-xs font-semibold text-accent-2 sm:text-base">
                  {category.shortName}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 売上ランキング */}
      <section className="mb-16 sm:mb-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-10 sm:gap-4">
          <div className="flex flex-col gap-2 sm:gap-3">
            <h2 className="text-xl font-semibold text-text sm:text-2xl">売上ランキング</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-text/70">
              お客様に選ばれている人気アイテムを、レビュー件数の多い順にご紹介します。
            </p>
          </div>
          <Link
            href="/ranking"
            className="text-sm font-medium text-main underline-offset-2 hover:underline"
          >
            ランキング一覧へ →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
          {rankingProducts.map((product, index) => (
            <RankingProductCard key={product.id} product={product} rank={index + 1} />
          ))}
        </div>
      </section>

      {/* おすすめ製品 */}
      <section className="mb-16 sm:mb-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-10 sm:gap-4">
          <div className="flex flex-col gap-2 sm:gap-3">
            <h2 className="text-xl font-semibold text-text sm:text-2xl">おすすめ製品</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-text/70">
              NOVORAが自信を持っておすすめするピックアップアイテムです。
            </p>
          </div>
          <Link
            href="/newarrival"
            className="text-sm font-medium text-main underline-offset-2 hover:underline"
          >
            新着製品を見る →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 定期便バナー */}
      <section className="mb-16 sm:mb-28">
        <Link
          href="/subscription"
          className="group relative block aspect-[4/5] overflow-hidden rounded-base bg-accent-1 sm:aspect-[3/2] lg:aspect-video"
        >
          <Image
            src="/images/common/subscriptionV1.jpg"
            alt="NOVORA 定期便"
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-text/55 via-text/10 to-transparent px-4 py-6 sm:px-10 sm:py-10">
            <p className="mb-2 text-[10px] tracking-widest text-accent-2/90 sm:text-xs">
              SUBSCRIPTION
            </p>
            <h2 className="text-lg font-semibold text-accent-2 sm:text-2xl">
              続けやすさを、定期便で
            </h2>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-accent-2/90 sm:text-sm">
              いつも使うアイテムを、お得な特典とともに自動でお届け。休止・解約もマイページからいつでも可能です。
            </p>
            <span className="mt-4 inline-flex w-fit rounded-base border border-accent-2 px-4 py-2 text-xs text-accent-2 transition-colors group-hover:bg-accent-2 group-hover:text-main sm:text-sm">
              定期便について見る
            </span>
          </div>
        </Link>
      </section>

      {/* ブランドコンセプト */}
      <section className="mb-16 sm:mb-28">
        <div className="grid gap-0 overflow-hidden rounded-base bg-accent-2 lg:grid-cols-2">
          <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[320px]">
            <Image
              src="/images/common/aboutV1.jpg"
              alt="NOVORAのブランドコンセプト"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-8 sm:px-10 sm:py-12">
            <p className="mb-2 text-xs tracking-widest text-main">ABOUT / CONCEPT</p>
            <h2 className="mb-4 whitespace-pre-line text-xl font-semibold text-text sm:text-2xl">
              {brandStatement.catchphrase}
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-text/70">{brandStatement.body}</p>
            <Link
              href="/about"
              className="inline-flex w-fit rounded-base border border-main px-5 py-2 text-sm text-main transition-colors hover:bg-main hover:text-accent-2"
            >
              コンセプトを読む
            </Link>
          </div>
        </div>
      </section>

      {/* お知らせ */}
      <section className="mb-16 sm:mb-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-10 sm:gap-4">
          <div className="flex flex-col gap-2 sm:gap-3">
            <h2 className="text-xl font-semibold text-text sm:text-2xl">お知らせ</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-text/70">
              新商品・キャンペーン・メンテナンスなどの最新情報です。
            </p>
          </div>
          <Link
            href="/news"
            className="text-sm font-medium text-main underline-offset-2 hover:underline"
          >
            お知らせ一覧へ →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {latestNews.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* ショッピングガイド */}
      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-10 sm:gap-4">
          <div className="flex flex-col gap-2 sm:gap-3">
            <h2 className="text-xl font-semibold text-text sm:text-2xl">ショッピングガイド</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-text/70">
              送料・お届け・お支払いについて、かんたんにご案内します。
            </p>
          </div>
          <Link
            href="/guide"
            className="text-sm font-medium text-main underline-offset-2 hover:underline"
          >
            ご利用ガイドへ →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {shoppingGuideItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-base border border-accent-1 bg-accent-2 px-5 py-5 transition-colors hover:border-main sm:px-6 sm:py-6"
            >
              <h3 className="mb-2 text-base font-semibold text-main">{item.title}</h3>
              <p className="text-sm leading-relaxed text-text/80">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
