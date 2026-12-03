import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <SectionHeading as="h1" align="center" eyebrow="Not Found" title="ページが見つかりません" />
      <p className="mb-10 mt-6 max-w-md text-sm leading-relaxed text-text/70">
        お探しのページは移動または削除された可能性があります。URLをご確認のうえ、トップページまたはカテゴリからお探しください。
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-base bg-main px-5 py-2.5 text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
        >
          トップへ戻る
        </Link>
        <Link
          href="/guide/faq"
          className="rounded-base border border-accent-1 bg-accent-2 px-5 py-2.5 text-sm font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
        >
          よくあるご質問
        </Link>
      </div>
    </div>
  );
}
