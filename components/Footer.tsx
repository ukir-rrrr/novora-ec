import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { operator } from "@/lib/data/company";
import Logo from "./Logo";

/** 共通フッター：カテゴリリンク・About/Concept・Subscription・インフォメーション・コピーライト */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-main text-accent-2">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="NOVORA トップページ" className="inline-block">
            <Logo className="h-5 text-accent-2" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-accent-2/80">
            サロン品質の美容を、セレクトしてお届けします。
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-display text-base font-medium uppercase tracking-[0.2em] text-gold-light">Category</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/category/${category.slug}`} className="underline-offset-4 hover:underline">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-display text-base font-medium uppercase tracking-[0.2em] text-gold-light">Brand</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/about" className="underline-offset-4 hover:underline">
                About / Concept
              </Link>
            </li>
            <li>
              <Link href="/subscription" className="underline-offset-4 hover:underline">
                定期便について
              </Link>
            </li>
            <li>
              <Link href="/news" className="underline-offset-4 hover:underline">
                お知らせ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-display text-base font-medium uppercase tracking-[0.2em] text-gold-light">Information</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/guide/faq" className="underline-offset-4 hover:underline">
                よくあるご質問
              </Link>
            </li>
            <li>
              <Link href="/contact" className="underline-offset-4 hover:underline">
                お問い合わせ
              </Link>
            </li>
            <li>
              <Link href="/guide" className="underline-offset-4 hover:underline">
                ご利用ガイド
              </Link>
            </li>
            <li>
              <Link href="/company" className="underline-offset-4 hover:underline">
                会社概要
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="underline-offset-4 hover:underline">
                プライバシーポリシー
              </Link>
            </li>
            <li>
              <Link href="/terms" className="underline-offset-4 hover:underline">
                利用規約
              </Link>
            </li>
            <li>
              <Link href="/legal" className="underline-offset-4 hover:underline">
                特定商取引法に基づく表記
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent-2/20 py-5">
        <div className="mx-auto flex max-w-6xl px-4 sm:px-6 flex-col items-center justify-between gap-2 text-xs text-accent-2/80 sm:flex-row">
          <p>
            運営会社：
            <Link href="/company" className="underline-offset-4 hover:underline">
              {operator.name}
            </Link>
          </p>
          <p>&copy; {year} NOVORA</p>
        </div>
      </div>
    </footer>
  );
}
