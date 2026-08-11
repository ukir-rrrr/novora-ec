import type { Metadata } from "next";
import NewArrivalProductCard from "@/components/NewArrivalProductCard";
import { getNewArrivalProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "新着製品 | NOVORA",
  description: "NOVORAの新着製品を発売日の新しい順にご紹介します。",
};

export default function NewArrivalPage() {
  const products = getNewArrivalProducts(12);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">NEW ARRIVAL</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">新着製品</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          NOVORAから新しく登場したアイテムを、発売日の新しい順にご紹介します。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
        {products.map((product) => (
          <NewArrivalProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
