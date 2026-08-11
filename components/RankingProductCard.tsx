import type { Product } from "@/lib/data/products";
import ProductCard from "./ProductCard";

interface RankingProductCardProps {
  product: Product;
  rank: number;
}

/**
 * ProductCardに順位バッジを重ねて表示するランキング用ラッパー。
 * ProductCard自体は変更せず、絶対配置のバッジを上に重ねることで
 * カテゴリ一覧など既存の見た目に影響を与えない。
 */
export default function RankingProductCard({ product, rank }: RankingProductCardProps) {
  return (
    <div className="relative">
      <span
        aria-label={`${rank}位`}
        className="absolute left-2 top-2 z-10 flex h-8 min-w-8 items-center justify-center rounded-base bg-main px-1.5 text-sm font-semibold text-accent-2 shadow-sm"
      >
        {rank}
      </span>
      <ProductCard product={product} />
    </div>
  );
}
