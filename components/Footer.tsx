import Link from "next/link";
import { categories } from "@/lib/data/categories";

/** 共通フッター：カテゴリリンク・About/Concept・Subscription・インフォメーション・コピーライト */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-main text-accent-2">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3 sm:gap-8 sm:px-6">
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wide">カテゴリ</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/category/${category.slug}`} className="hover:underline">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wide">ブランド</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/about" className="hover:underline">
                About / Concept
              </Link>
            </li>
            <li>
              <Link href="/subscription" className="hover:underline">
                定期便について
              </Link>
            </li>
            <li>
              <Link href="/news" className="hover:underline">
                お知らせ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wide">インフォメーション</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/guide/faq" className="hover:underline">
                よくあるご質問
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                お問い合わせ
              </Link>
            </li>
            <li>
              <Link href="/guide" className="hover:underline">
                ご利用ガイド
              </Link>
            </li>
            <li>
              <Link href="/company" className="hover:underline">
                会社概要
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline">
                プライバシーポリシー
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:underline">
                利用規約
              </Link>
            </li>
            <li>
              <Link href="/legal" className="hover:underline">
                特定商取引法に基づく表記
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent-2/20 px-4 py-4 text-center text-xs sm:px-6">
        &copy; {year} NOVORA. All Rights Reserved.
      </div>
    </footer>
  );
}
