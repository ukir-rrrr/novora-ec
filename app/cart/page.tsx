"use client";

import Link from "next/link";
import CartItemRow from "@/components/CartItemRow";
import PriceTag from "@/components/PriceTag";
import { useCart, type CartItem } from "@/lib/cart-context";
import { categories } from "@/lib/data/categories";
import { getProductById, type Product } from "@/lib/data/products";
import {
  FREE_SHIPPING_THRESHOLD,
  calculateShippingFee,
} from "@/lib/shipping";
import SectionHeading from "@/components/SectionHeading";

interface ResolvedCartItem {
  item: CartItem;
  product: Product;
}

/**
 * カートページ。
 * カート内容の表示・数量変更・削除はすべてlib/cart-context.tsx（localStorage永続化）
 * を介したクライアント側のみの処理であり、サーバーへの送信・在庫確認・決済処理は行わない。
 * 決済連携はcheckoutページ実装時に別途行う。
 */
export default function CartPage() {
  const { items, isHydrated, updateQuantity, removeItem } = useCart();

  // カートに保存されたproductIdが商品マスタに存在しない場合は表示から除外する
  const resolvedItems: ResolvedCartItem[] = items
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is ResolvedCartItem => entry !== null);

  const subtotal = resolvedItems.reduce((sum, { item, product }) => {
    if (product.price == null) return sum;
    return sum + product.price * item.quantity;
  }, 0);
  const shippingFee = calculateShippingFee(subtotal);
  const total = subtotal + shippingFee;

  // localStorageからの復元完了前は、空カート表示への一瞬のちらつきを避けるため何も表示しない
  if (!isHydrated) {
    return <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16" />;
  }

  if (resolvedItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <SectionHeading as="h1" align="center" eyebrow="Cart" title="カートに商品がありません" />

        <div className="mx-auto mt-10 flex size-40 items-center justify-center rounded-full bg-surface text-main sm:size-48">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-16 sm:size-20"
          >
            <path d="M3 4h2.2l2.1 10.2a1 1 0 0 0 1 .8h8.4a1 1 0 0 0 1-.76L19.5 8H6.1" />
            <circle cx="9" cy="19.2" r="1.2" />
            <circle cx="16.5" cy="19.2" r="1.2" />
          </svg>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-text/70">
          お気に入りのアイテムをカテゴリから見つけて、カートに追加してください。
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="rounded-base border border-accent-1 bg-accent-2 px-4 py-2 text-sm font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
            >
              {category.shortName}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="mt-8 inline-block text-sm text-text/70 underline-offset-2 transition-colors hover:text-main hover:underline"
        >
          トップページへ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Cart"
          title="カート"
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-3 lg:gap-16">
        <div className="lg:col-span-2">
          {resolvedItems.map(({ item, product }) => (
            <CartItemRow
              key={`${item.productId}-${item.plan}`}
              item={item}
              product={product}
              onQuantityChange={(quantity) =>
                updateQuantity(item.productId, item.plan, quantity)
              }
              onRemove={() => removeItem(item.productId, item.plan)}
            />
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-col gap-4 rounded-base bg-surface p-6">
            <h2 className="text-lg font-medium text-text">ご注文内容</h2>

            <div className="flex items-center justify-between text-sm text-text/80">
              <span>小計</span>
              <PriceTag price={subtotal} className="text-sm" />
            </div>

            <div className="flex items-center justify-between text-sm text-text/80">
              <span>送料</span>
              {shippingFee === 0 ? (
                <span className="text-sm font-medium text-main">無料</span>
              ) : (
                <PriceTag price={shippingFee} className="text-sm" />
              )}
            </div>

            <p className="text-xs leading-relaxed text-text/70">
              {shippingFee === 0
                ? "送料無料の対象です。"
                : `${FREE_SHIPPING_THRESHOLD.toLocaleString()}円（税込）以上のご注文で送料無料になります。`}
              <br />
              送料は配送先の地域により異なります（本州:600円／四国・九州・北海道・沖縄:1,000円、税込）。上記は本州へお届けする場合の金額です。
            </p>

            <div className="flex items-center justify-between border-t border-accent-1 pt-4 text-base font-medium text-text">
              <span>合計（税込）</span>
              <PriceTag price={total} className="text-lg" />
            </div>

            <Link
              href="/checkout"
              className="mt-2 w-full rounded-base bg-main px-6 py-3 text-center text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
            >
              レジに進む
            </Link>

            <Link
              href="/"
              className="text-center text-xs text-text/70 underline-offset-2 transition-colors hover:text-main hover:underline"
            >
              お買い物を続ける
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
