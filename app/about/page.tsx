import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { categories } from "@/lib/data/categories";
import { aboutStorySections, brandStatement, getAboutPickupProducts } from "@/lib/data/about";

export const metadata: Metadata = {
  title: "About / Concept | NOVORA",
  description:
    "NOVORAのブランドコンセプト。プロの確かさを、毎日の美しさに。サロン品質の美容商材を選んでお届けするビューティーセレクトショップです。",
};

export default function AboutPage() {
  const pickupProducts = getAboutPickupProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* ヒーロー：ブランドコンセプト訴求（文字は画像の外に置く） */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-10 flex flex-col gap-5">
          <SectionHeading as="h1" eyebrow="About" title={brandStatement.catchphrase} />
          <p className="max-w-2xl text-base font-medium leading-relaxed text-text">
            {brandStatement.lead}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">{brandStatement.body}</p>
        </div>

        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-base bg-surface">
          <Image
            src="/images/common/aboutV3.jpg"
            alt="サロン品質の美容商材"
            fill
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* ストーリー3セクション */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Our Approach"
            title="NOVORAの考え方"
            description="サロン品質の美容商材をお届けするために、大切にしている3つのことをご紹介します。"
          />
        </div>

        <div className="flex flex-col gap-6">
          {aboutStorySections.map((section) => (
            <article
              key={section.id}
              className="rounded-base border border-accent-1 bg-surface px-6 py-8 sm:px-10 sm:py-10"
            >
              <p className="mb-2 font-display text-sm uppercase tracking-[0.25em] text-gold">
                {section.label}
              </p>
              <h3 className="mb-4 text-lg font-medium tracking-wide text-text sm:text-xl">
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

      {/* ピックアップ商品 */}
      <section className="mb-20 sm:mb-28">
        <div className="mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Selection"
            title="NOVORAのセレクト"
            description="各カテゴリから、NOVORAが選んだアイテムをご紹介します。"
          />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {pickupProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA：カテゴリ一覧への誘導 */}
      <section>
        <div className="rounded-base bg-surface px-6 py-12 text-center sm:py-16">
          <SectionHeading
            align="center"
            eyebrow="Shop"
            title="カテゴリから選ぶ"
            description="スキンケア、メイクアップ、ヘア&ボディケア、美容機器からお選びください。"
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
