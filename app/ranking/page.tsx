import type { Metadata } from "next";
import RankingProductCard from "@/components/RankingProductCard";
import { getRankingProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "売上ランキング | NOVORA",
  description: "NOVORAでお客様に選ばれている人気商品を売上ランキング形式でご紹介します。",
};

export default function RankingPage() {
  const products = getRankingProducts(10);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">RANKING</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">売上ランキング</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          多くのお客様に選ばれている人気アイテムを、レビュー件数の多い順にランキング形式でご紹介します。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
        {products.map((product, index) => (
          <RankingProductCard key={product.id} product={product} rank={index + 1} />
        ))}
      </div>
    </div>
  );
}
