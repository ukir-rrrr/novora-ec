import Link from "next/link";
import { categories } from "@/lib/data/categories";

interface CategoryNavProps {
  className?: string;
  /** scroll: モバイル横スクロール用。default: 通常の折り返し可ナビ */
  variant?: "default" | "scroll";
}

/** 4カテゴリへ遷移する共通ナビゲーション */
export default function CategoryNav({
  className = "",
  variant = "default",
}: CategoryNavProps) {
  const isScroll = variant === "scroll";

  return (
    <nav className={className} aria-label="カテゴリナビゲーション">
      <ul
        className={
          isScroll
            ? "flex w-max min-w-full items-center justify-between gap-6 text-[13px] tracking-[0.1em] sm:gap-8"
            : "flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm tracking-[0.1em]"
        }
      >
        {categories.map((category) => (
          <li key={category.slug} className={isScroll ? "shrink-0" : undefined}>
            <Link
              href={`/category/${category.slug}`}
              className="whitespace-nowrap text-text transition-colors underline-offset-8 hover:text-gold hover:underline"
            >
              {category.shortName}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
