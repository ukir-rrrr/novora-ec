"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PriceTag from "@/components/PriceTag";
import { useAuth } from "@/lib/auth-context";
import {
  getSubscriptionProduct,
  mockSubscriptions,
  type Subscription,
  type SubscriptionStatus,
} from "@/lib/data/subscriptions-mock";
import SectionHeading from "@/components/SectionHeading";

const STATUS_STYLES: Record<SubscriptionStatus, string> = {
  有効: "bg-main text-accent-2",
  休止中: "bg-accent-1 text-text",
  解約済み: "bg-text/10 text-text/70",
};

/**
 * マイページ「定期便管理」。
 *
 * 【重要】isLoggedInはlocalStorageのみを見るクライアント側のダミー認証判定であり、
 * サーバー側のセッション/トークンによる検証を一切伴わない（lib/auth-context.tsx参照）。
 * 本番運用時は実バックエンド認証（サーバーセッション/JWT等）に置き換える必要がある。
 * このページで表示する契約内容は個人情報のため、未ログイン時は/loginへリダイレクトし
 * 一覧を描画しない。
 *
 * また、休止・解約・再開の操作はバックエンドAPIを持たないため、
 * lib/data/subscriptions-mock.tsの配列自体を書き換えるのではなく、
 * このページ内のクライアント側state（コピー）上でのみ状態を切り替える簡易実装であり、
 * ページを離れる・再読込すると元のモック状態に戻る。本番実装時は実際の契約管理APIの
 * 呼び出しに置き換える必要がある。
 */
export default function MypageSubscriptionPage() {
  const router = useRouter();
  const { isLoggedIn, isHydrated } = useAuth();

  useEffect(() => {
    if (isHydrated && !isLoggedIn) {
      router.replace("/login");
    }
  }, [isHydrated, isLoggedIn, router]);

  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() =>
    mockSubscriptions.map((subscription) => ({ ...subscription }))
  );

  if (!isHydrated || !isLoggedIn) {
    return <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16" />;
  }

  function updateStatus(id: string, nextStatus: SubscriptionStatus) {
    setSubscriptions((prev) =>
      prev.map((subscription) =>
        subscription.id === id ? { ...subscription, status: nextStatus } : subscription
      )
    );
  }

  function handlePause(subscription: Subscription, productName: string) {
    if (!window.confirm(`「${productName}」の定期便を休止しますか？`)) return;
    updateStatus(subscription.id, "休止中");
  }

  function handleResume(subscription: Subscription, productName: string) {
    if (!window.confirm(`「${productName}」の定期便を再開しますか？`)) return;
    updateStatus(subscription.id, "有効");
  }

  function handleCancel(subscription: Subscription, productName: string) {
    if (
      !window.confirm(
        `「${productName}」の定期便を解約しますか？この操作は取り消せません。`
      )
    )
      return;
    updateStatus(subscription.id, "解約済み");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-4 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Subscription"
          title="定期便管理"
        />
        <Link
          href="/mypage"
          className="text-sm text-text/70 underline-offset-2 transition-colors hover:text-main hover:underline"
        >
          ← マイページトップへ戻る
        </Link>
      </div>

      {subscriptions.length === 0 ? (
        <p className="text-sm text-text/70">現在ご契約中の定期便はありません。</p>
      ) : (
        <div className="flex flex-col gap-6">
          {subscriptions.map((subscription) => {
            const product = getSubscriptionProduct(subscription);
            if (!product) return null;
            return (
              <div
                key={subscription.id}
                className="flex flex-col gap-4 rounded-base border border-accent-1 bg-accent-2 p-6 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${product.id}`}
                  className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-base bg-surface"
                >
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    sizes="80px"
                    className="object-contain p-1.5 mix-blend-multiply"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-sm font-medium text-text transition-colors hover:text-main sm:text-base"
                    >
                      {product.name}
                    </Link>
                    <span
                      className={`rounded-base px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[subscription.status]}`}
                    >
                      {subscription.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-text/70">お届け周期: {subscription.cycle}</p>
                  {subscription.status === "有効" && (
                    <p className="text-xs text-text/70">
                      次回お届け予定日: {formatDate(subscription.nextDeliveryDate)}
                    </p>
                  )}
                  <PriceTag price={product.price} className="mt-2 text-sm" />
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  {subscription.status === "有効" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handlePause(subscription, product.name)}
                        className="rounded-base border border-accent-1 bg-accent-2 px-4 py-2 text-xs font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
                      >
                        休止する
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCancel(subscription, product.name)}
                        className="rounded-base border border-accent-1 bg-accent-2 px-4 py-2 text-xs font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
                      >
                        解約する
                      </button>
                    </>
                  )}
                  {subscription.status === "休止中" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleResume(subscription, product.name)}
                        className="rounded-base bg-main px-4 py-2 text-xs font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
                      >
                        再開する
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCancel(subscription, product.name)}
                        className="rounded-base border border-accent-1 bg-accent-2 px-4 py-2 text-xs font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
                      >
                        解約する
                      </button>
                    </>
                  )}
                  {subscription.status === "解約済み" && (
                    <span className="text-xs text-text/70">解約済みです</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
