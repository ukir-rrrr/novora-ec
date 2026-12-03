import Link from "next/link";
import { formatNewsDate, getNewsExcerpt, type NewsArticle } from "@/lib/data/news";

interface NewsCardProps {
  article: NewsArticle;
}

/**
 * お知らせ一覧・TOPページ「お知らせ一覧（最新3件）」で共通利用するカード。
 * タイトル・日付・カテゴリタグ・抜粋を表示し、詳細ページへリンクする。
 */
export default function NewsCard({ article }: NewsCardProps) {
  return (
    <Link
      href={`/news/${article.id}`}
      className="flex flex-col gap-3 rounded-base border border-accent-1 bg-accent-2 p-5 transition-colors hover:border-main hover:bg-surface sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-base bg-accent-1 px-2 py-0.5 text-xs text-text/80">
          {article.category}
        </span>
        <time dateTime={article.publishedAt} className="text-xs text-text/70">
          {formatNewsDate(article.publishedAt)}
        </time>
      </div>
      <h2 className="text-base font-medium leading-snug text-text sm:text-lg">
        {article.title}
      </h2>
      <p className="text-sm leading-relaxed text-text/70">{getNewsExcerpt(article)}</p>
    </Link>
  );
}
