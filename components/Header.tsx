"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Form from "next/form";
import { usePathname } from "next/navigation";
import CategoryNav from "./CategoryNav";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";
import Logo from "./Logo";

/** 共通ヘッダー：ロゴ(左)・カテゴリナビ(中央)・検索/会員/カート(右)。スクロール時sticky表示。 */
export default function Header() {
  const { itemCount } = useCart();
  const { isLoggedIn } = useAuth();
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // ページ遷移時は検索ボックスを閉じる（/searchページ自体にも検索ボックスがあるため）
  // レンダー中にpathnameの変化を検知して状態を調整する（Reactの推奨パターン）
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsSearchOpen(false);
  }

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-main px-4 py-1.5 text-center text-[11px] tracking-[0.15em] text-accent-2 sm:text-xs">
        税込{FREE_SHIPPING_THRESHOLD.toLocaleString()}円以上のご注文で送料無料
      </div>
      <div className="border-b border-accent-1 bg-accent-2/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center shrink-0" aria-label="NOVORA トップページ">
          <Logo className="h-[18px] text-main sm:h-[22px]" />
        </Link>

        <CategoryNav className="hidden lg:block" />

        <div className="flex items-center gap-4 shrink-0 text-text">
          <Link
            href="/search"
            aria-label="検索"
            aria-expanded={isSearchOpen}
            className="transition-colors hover:text-gold"
            onClick={(event) => {
              // JS有効時は検索ボックスの開閉に切り替える（JS無効時は/searchへ通常遷移）
              event.preventDefault();
              setIsSearchOpen((prev) => !prev);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </Link>
          <Link
            href={isLoggedIn ? "/mypage" : "/login"}
            aria-label={isLoggedIn ? "会員ページ" : "ログイン"}
            className="transition-colors hover:text-gold"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>
          <Link
            href="/cart"
            aria-label={`カート${itemCount > 0 ? `（${itemCount}点）` : ""}`}
            className="relative transition-colors hover:text-gold"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 5h2l2.4 12.1a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8H6" />
              <circle cx="9" cy="21" r="1" />
              <circle cx="17" cy="21" r="1" />
            </svg>
            {itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-main px-1 text-[10px] font-medium leading-none text-accent-2"
              >
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t border-accent-1 bg-accent-2">
          <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            <Form action="/search" className="flex gap-2">
              <input
                ref={searchInputRef}
                type="text"
                name="q"
                placeholder="商品名・キーワードで検索"
                aria-label="検索キーワード"
                className="w-full rounded-base border border-accent-1 bg-accent-2 px-3 py-2 text-sm text-text outline-none transition-colors focus:border-main"
              />
              <button
                type="submit"
                className="shrink-0 rounded-base bg-main px-4 py-2 text-sm font-medium text-accent-2 transition-colors hover:bg-main-dark"
              >
                検索
              </button>
            </Form>
          </div>
        </div>
      )}

      <div className="border-t border-accent-1 lg:hidden">
        <div className="mx-auto max-w-6xl overflow-x-auto overscroll-x-contain px-4 py-2.5 sm:px-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <CategoryNav variant="scroll" />
        </div>
      </div>
      </div>
    </header>
  );
}
