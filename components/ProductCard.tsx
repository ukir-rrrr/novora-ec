import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data/products";
import { getCategoryBySlug } from "@/lib/data/categories";
import PriceTag from "./PriceTag";

interface ProductCardProps {
  product: Product;
}

/** 商品カード：画像(1:1)・カテゴリタグ・商品名・価格・レビュー件数を表示 */
export default function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.category);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-base bg-accent-2 transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-base bg-accent-2">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-opacity duration-300 group-hover:opacity-90"
        />
      </div>
      <div className="flex flex-col gap-1 px-2 py-3 sm:px-4 sm:py-4">
        {category && (
          <span className="w-fit rounded-base bg-accent-1 px-2 py-0.5 text-[10px] text-text/80 sm:text-xs">
            {category.shortName}
          </span>
        )}
        <p className="text-xs font-medium leading-snug text-text sm:text-sm">{product.name}</p>
        <PriceTag price={product.price} className="text-xs sm:text-sm" />
        <p className="text-[10px] text-text/60 sm:text-xs">レビュー {product.reviewCount}件</p>
      </div>
    </Link>
  );
}
