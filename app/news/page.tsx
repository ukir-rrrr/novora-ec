import type { Metadata } from "next";
import NewsCard from "@/components/NewsCard";
import { getAllNews } from "@/lib/data/news";

export const metadata: Metadata = {
  title: "お知らせ | NOVORA",
  description: "NOVORAからの新商品・キャンペーン・メンテナンス等のお知らせ一覧です。",
};

export default function NewsPage() {
  const articles = getAllNews();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-3 sm:mb-16">
        <p className="text-xs tracking-widest text-main">NEWS</p>
        <h1 className="text-2xl font-semibold text-text sm:text-3xl">お知らせ</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text/70">
          NOVORAからの新商品・キャンペーン・メンテナンス等の最新情報をお届けします。
        </p>
      </div>

      {articles.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-text/60">現在お知らせはありません。</p>
      )}
    </div>
  );
}
