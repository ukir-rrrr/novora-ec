import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="mb-3 text-xs tracking-widest text-main">404</p>
      <h1 className="mb-4 text-2xl font-semibold text-text sm:text-3xl">
        ページが見つかりません
      </h1>
      <p className="mb-10 max-w-md text-sm leading-relaxed text-text/70">
        お探しのページは移動または削除された可能性があります。URLをご確認のうえ、トップページまたはカテゴリからお探しください。
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-base bg-main px-5 py-2.5 text-sm font-semibold text-accent-2 transition-colors hover:bg-main-dark"
        >
          トップへ戻る
        </Link>
        <Link
          href="/guide/faq"
          className="rounded-base border border-accent-1 bg-accent-2 px-5 py-2.5 text-sm text-text transition-colors hover:border-main hover:text-main"
        >
          よくあるご質問
        </Link>
      </div>
    </div>
  );
}
