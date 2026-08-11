"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import PriceTag from "@/components/PriceTag";
import { useCart } from "@/lib/cart-context";
import type { OrderCompletionSnapshot } from "@/lib/order-completion";
import { consumeOrderCompletion } from "./actions";

/**
 * 購入完了ページ。
 * 金額・明細はクエリではなく、submitOrder がセットした署名付き httpOnly cookie を
 * Server Action 経由で一度だけ消費して取得する。
 */
export default function CheckoutCompletePage() {
  const router = useRouter();
  const { clearCart, isHydrated } = useCart();
  const [summary, setSummary] = useState<OrderCompletionSnapshot | null>(null);
  const hasConsumedRef = useRef(false);

  useEffect(() => {
    if (!isHydrated || hasConsumedRef.current) return;
    hasConsumedRef.current = true;

    void (async () => {
      const result = await consumeOrderCompletion();
      if (!result) {
        router.replace("/");
        return;
      }
      setSummary(result);
      // 検証成功時のみカートをクリア（偽URLでは Server Action が null を返す）
      clearCart();
    })();
  }, [isHydrated, router, clearCart]);

  if (!summary) {
    return <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24" />;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
      <p className="text-xs tracking-widest text-main">THANK YOU</p>
      <h1 className="mt-3 text-2xl font-semibold text-text sm:text-3xl">
        ご注文ありがとうございました
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-text/70">
        ご注文を受け付けました。確認メールをお送りしておりますので、内容をご確認ください。
        <br />
        通常、ご購入手続き完了後2〜3営業日で発送いたします。
      </p>

      <div className="mt-8 inline-block rounded-base bg-accent-1/40 px-6 py-3">
        <p className="text-xs text-text/60">注文番号</p>
        <p className="text-lg font-semibold tracking-wide text-text">{summary.orderNumber}</p>
      </div>

      <div className="mt-10 rounded-base bg-accent-2 p-6 text-left">
        <h2 className="mb-4 text-base font-semibold text-text">ご注文内容</h2>

        {summary.items.length > 0 ? (
          <div className="flex flex-col">
            {summary.items.map((item) => (
              <div
                key={`${item.productId}-${item.plan}`}
                className="flex gap-4 border-b border-accent-1 py-4 first:pt-0 last:border-b-0"
              >
                <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-base bg-accent-1/30">
                  <Image
                    src={item.imageUrl}
                    alt={item.productName}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-text">{item.productName}</p>
                    <p className="mt-1 text-xs text-text/60">
                      {item.plan === "subscription" ? "定期便" : "都度購入"} × {item.quantity}
                    </p>
                  </div>
                  <PriceTag price={item.unitPrice * item.quantity} className="text-sm" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-text/60">ご注文内容の詳細はマイページからご確認いただけます。</p>
        )}

        <div className="mt-4 flex flex-col gap-2 border-t border-accent-1 pt-4 text-sm text-text/80">
          <div className="flex items-center justify-between">
            <span>小計</span>
            <PriceTag price={summary.subtotal} className="text-sm" />
          </div>
          <div className="flex items-center justify-between">
            <span>送料</span>
            {summary.shippingFee === 0 ? (
              <span className="text-sm font-semibold text-main">無料</span>
            ) : (
              <PriceTag price={summary.shippingFee} className="text-sm" />
            )}
          </div>
          <div className="flex items-center justify-between text-base font-semibold text-text">
            <span>合計（税込）</span>
            <PriceTag price={summary.total} className="text-lg" />
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-base bg-main px-6 py-3 text-sm font-semibold text-accent-2 transition-colors hover:bg-main-dark"
        >
          トップページへ
        </Link>
        <Link
          href="/mypage"
          className="rounded-base border border-accent-1 bg-accent-2 px-6 py-3 text-sm text-text transition-colors hover:border-main hover:text-main"
        >
          マイページで注文履歴を見る
        </Link>
      </div>
    </div>
  );
}
