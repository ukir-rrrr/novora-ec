"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

/**
 * マイページトップ。
 *
 * 【重要】isLoggedInはlocalStorageのみを見るクライアント側のダミー認証判定であり、
 * サーバー側のセッション/トークンによる検証を一切伴わない（lib/auth-context.tsx参照）。
 * 本番運用時は、この一式を実バックエンド認証（サーバーセッション/JWT等）による
 * アクセス制御に置き換える必要がある。現段階のMVPでは、未ログイン時に会員情報・
 * 購入履歴・定期便契約（個人情報）を閲覧できないよう、下記のとおり最低限のガードのみ行う。
 */
export default function MypagePage() {
  const router = useRouter();
  const { user, isLoggedIn, isHydrated, logout } = useAuth();

  useEffect(() => {
    if (isHydrated && !isLoggedIn) {
      router.replace("/login");
    }
  }, [isHydrated, isLoggedIn, router]);

  // localStorageからの復元完了前、および未ログイン時（リダイレクト待ち）は
  // 会員情報を含む内容を描画しない。
  if (!isHydrated || !isLoggedIn || !user) {
    return <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16" />;
  }

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">MY PAGE</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">マイページ</h1>
        <p className="text-sm text-text/70">ようこそ、{user.name} 様</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/mypage/orders"
          className="flex flex-col gap-2 rounded-base border border-accent-1 bg-accent-2 p-6 transition-colors hover:border-main"
        >
          <h2 className="text-base font-semibold text-text">購入履歴</h2>
          <p className="text-sm text-text/60">
            これまでのご注文内容・お届け状況をご確認いただけます。
          </p>
        </Link>

        <Link
          href="/mypage/subscription"
          className="flex flex-col gap-2 rounded-base border border-accent-1 bg-accent-2 p-6 transition-colors hover:border-main"
        >
          <h2 className="text-base font-semibold text-text">定期便管理</h2>
          <p className="text-sm text-text/60">
            ご契約中の定期便の確認・お届けサイクルの休止・解約ができます。
          </p>
        </Link>
      </div>

      <div className="mt-10 rounded-base bg-accent-1/40 p-6">
        <h2 className="text-sm font-semibold text-text">会員情報</h2>
        <dl className="mt-3 flex flex-col gap-2 text-sm text-text/80">
          <div className="flex justify-between gap-4">
            <dt className="text-text/60">氏名</dt>
            <dd>{user.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-text/60">メールアドレス</dt>
            <dd className="truncate">{user.email}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-8 rounded-base border border-accent-1 bg-accent-2 px-6 py-3 text-sm text-text transition-colors hover:border-main hover:text-main"
      >
        ログアウト
      </button>
    </div>
  );
}
