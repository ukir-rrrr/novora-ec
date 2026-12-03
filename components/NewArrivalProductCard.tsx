import type { Product } from "@/lib/data/products";
import ProductCard from "./ProductCard";

interface NewArrivalProductCardProps {
  product: Product;
}

/**
 * ProductCardに「NEW」バッジを重ねて表示する新着製品用ラッパー。
 * ProductCard自体は変更せず、絶対配置のバッジを上に重ねることで
 * カテゴリ一覧など既存の見た目に影響を与えない。
 */
export default function NewArrivalProductCard({ product }: NewArrivalProductCardProps) {
  return (
    <div className="relative">
      <span
        aria-label="新着商品"
        className="absolute left-2 top-2 z-10 rounded-base bg-main px-2 py-1 font-display text-xs font-medium tracking-[0.2em] text-gold-light"
      >
        NEW
      </span>
      <ProductCard product={product} />
    </div>
  );
}
