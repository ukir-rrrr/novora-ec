import Image from "next/image";
import Link from "next/link";
import { productPriceNote, type Product } from "@/lib/data/products";
import { getCategoryBySlug } from "@/lib/data/categories";
import PriceTag from "./PriceTag";

interface ProductCardProps {
  product: Product;
}

/** 商品カード：画像(1:1)・カテゴリ(英字)・商品名・価格・レビュー件数を表示 */
export default function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.category);

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative aspect-square w-full overflow-hidden rounded-base bg-surface">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-[8%] mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-1 px-1 py-3 sm:py-4">
        {category && (
          <span className="font-display text-xs font-medium uppercase tracking-[0.15em] text-gold sm:text-sm">
            {category.label}
          </span>
        )}
        <p className="line-clamp-2 text-xs font-medium leading-snug text-text sm:text-sm">
          {product.name}
        </p>
        <PriceTag
          price={product.price}
          note={productPriceNote(product)}
          className="text-xs sm:text-sm"
        />
        {product.reviewCount > 0 ? (
          <p className="text-xs text-text/70">レビュー {product.reviewCount}件</p>
        ) : null}
      </div>
    </Link>
  );
}
