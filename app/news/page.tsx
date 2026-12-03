import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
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
      <div className="mb-10 sm:mb-14">
        <SectionHeading
          as="h1"
          eyebrow="News"
          title="お知らせ"
          description="NOVORAからの新商品・キャンペーン・メンテナンス等の最新情報をお届けします。"
        />
      </div>

      {articles.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-text/70">現在お知らせはありません。</p>
      )}
    </div>
  );
}
