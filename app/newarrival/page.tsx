import type { Metadata } from "next";
import NewArrivalProductCard from "@/components/NewArrivalProductCard";
import { getNewArrivalProducts } from "@/lib/data/products";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "新着製品 | NOVORA",
  description: "NOVORAの新着製品を新しい順にご紹介します。",
};

export default function NewArrivalPage() {
  const products = getNewArrivalProducts(12);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="New Arrival"
          title="新着製品"
          description="NOVORAから新しく並んだアイテムを、新しい順にご紹介します。"
        />
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
        {products.map((product) => (
          <NewArrivalProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
