import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/data/categories";
import { aboutStorySections, brandStatement, getAboutPickupProducts } from "@/lib/data/about";

export const metadata: Metadata = {
  title: "About / Concept | NOVORA",
  description:
    "NOVORAのブランドコンセプト。国産・自然由来原料へのこだわり、オーガニックという選択、発酵成分への取り組みについてご紹介します。",
};

export default function AboutPage() {
  const pickupProducts = getAboutPickupProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* ヒーロー：ブランドコンセプト訴求 */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs tracking-widest text-main">ABOUT / CONCEPT</p>
          <h1 className="whitespace-pre-line text-2xl font-semibold text-text sm:text-3xl">
            {brandStatement.catchphrase}
          </h1>
          <p className="max-w-2xl text-sm font-medium leading-relaxed text-main">
            {brandStatement.lead}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">{brandStatement.body}</p>
        </div>

        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-base bg-accent-1 sm:aspect-video">
          <Image
            src="/images/common/aboutV1.jpg"
            alt="NOVORAのブランドコンセプト"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* 国産へのこだわり / オーガニックという選択 / 発酵成分 */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">NOVORAのものづくり</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">
            日々の習慣に寄り添うために、NOVORAが大切にしている3つの考え方をご紹介します。
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {aboutStorySections.map((section) => (
            <article
              key={section.id}
              className="rounded-base border border-accent-1 bg-accent-2 px-6 py-8 sm:px-10 sm:py-10"
            >
              <p className="mb-2 text-xs tracking-widest text-main">{section.label}</p>
              <h3 className="mb-4 text-lg font-semibold text-text sm:text-xl">
                {section.title}
              </h3>
              <div className="flex flex-col gap-3">
                {section.body.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-relaxed text-text/80">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ピックアップ商品：商品詳細への誘導 */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10">
          <h2 className="text-xl font-semibold text-text sm:text-2xl">NOVORAのアイテム</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">
            コンセプトを形にした、各カテゴリのアイテムをご紹介します。
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {pickupProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA：カテゴリ一覧への誘導 */}
      <section>
        <div className="rounded-base bg-main px-6 py-10 text-center text-accent-2 sm:py-14">
          <h2 className="mb-3 text-lg font-semibold sm:text-xl">
            まずはお気に入りの1品を見つける
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-accent-2/90">
            カテゴリからNOVORAのアイテムをじっくりお選びください。続けやすいものから、少しずつ。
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
