"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PriceTag from "@/components/PriceTag";
import { useAuth } from "@/lib/auth-context";
import { getOrderItemProduct, mockOrders, type OrderStatus } from "@/lib/data/orders";

const STATUS_STYLES: Record<OrderStatus, string> = {
  処理中: "bg-accent-1 text-text",
  発送済み: "bg-main/15 text-main-dark",
  配達完了: "bg-main text-accent-2",
};

/**
 * マイページ「購入履歴」一覧。
 *
 * 【重要】isLoggedInはlocalStorageのみを見るクライアント側のダミー認証判定であり、
 * サーバー側のセッション/トークンによる検証を一切伴わない（lib/auth-context.tsx参照）。
 * 本番運用時は実バックエンド認証（サーバーセッション/JWT等）に置き換える必要がある。
 * このページで表示する注文内容は個人情報のため、未ログイン時は/loginへリダイレクトし
 * 一覧を描画しない。
 */
export default function MypageOrdersPage() {
  const router = useRouter();
  const { isLoggedIn, isHydrated } = useAuth();

  useEffect(() => {
    if (isHydrated && !isLoggedIn) {
      router.replace("/login");
    }
  }, [isHydrated, isLoggedIn, router]);

  if (!isHydrated || !isLoggedIn) {
    return <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16" />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">ORDER HISTORY</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">購入履歴</h1>
        <Link
          href="/mypage"
          className="text-sm text-text/60 underline-offset-2 transition-colors hover:text-main hover:underline"
        >
          ← マイページトップへ戻る
        </Link>
      </div>

      {mockOrders.length === 0 ? (
        <p className="text-sm text-text/60">ご注文履歴はまだありません。</p>
      ) : (
        <div className="flex flex-col gap-6">
          {mockOrders.map((order) => (
            <div key={order.id} className="rounded-base bg-accent-2 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-accent-1 pb-4">
                <div>
                  <p className="text-xs text-text/60">注文日: {formatDate(order.orderedAt)}</p>
                  <p className="text-sm font-medium text-text">注文番号: {order.id}</p>
                </div>
                <span
                  className={`rounded-base px-3 py-1 text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex flex-col">
                {order.items.map((item, index) => {
                  const product = getOrderItemProduct(item);
                  if (!product) return null;
                  return (
                    <div
                      key={`${order.id}-${item.productId}-${index}`}
                      className="flex gap-4 border-b border-accent-1 py-4 last:border-b-0"
                    >
                      <Link
                        href={`/products/${product.id}`}
                        className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-base bg-accent-1/30"
                      >
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${product.id}`}
                            className="text-sm font-medium text-text transition-colors hover:text-main"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-xs text-text/60">
                            {item.plan === "subscription" ? "定期便" : "都度購入"} × {item.quantity}
                          </p>
                        </div>
                        <PriceTag
                          price={item.priceAtPurchase * item.quantity}
                          className="text-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col gap-2 border-t border-accent-1 pt-4 text-sm text-text/80">
                <div className="flex items-center justify-between">
                  <span>小計</span>
                  <PriceTag price={order.subtotal} className="text-sm" />
                </div>
                <div className="flex items-center justify-between">
                  <span>送料</span>
                  {order.shippingFee === 0 ? (
                    <span className="text-sm font-semibold text-main">無料</span>
                  ) : (
                    <PriceTag price={order.shippingFee} className="text-sm" />
                  )}
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-text">
                  <span>合計（税込）</span>
                  <PriceTag price={order.total} className="text-base" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
