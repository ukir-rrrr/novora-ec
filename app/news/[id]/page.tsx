import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNewsDate, getNewsById, newsArticles } from "@/lib/data/news";

export function generateStaticParams() {
  return newsArticles.map((article) => ({ id: article.id }));
}

export async function generateMetadata(
  props: PageProps<"/news/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const article = getNewsById(id);

  if (!article) {
    return { title: "お知らせが見つかりません | NOVORA" };
  }

  return {
    title: `${article.title} | NOVORA`,
    description: article.body[0],
  };
}

export default async function NewsDetailPage(props: PageProps<"/news/[id]">) {
  const { id } = await props.params;
  const article = getNewsById(id);

  if (!article) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <Link
        href="/news"
        className="mb-6 inline-flex items-center gap-1 text-xs text-text/60 transition-colors hover:text-main sm:mb-10"
      >
        ← お知らせ一覧へ戻る
      </Link>

      <article>
        <div className="mb-6 flex flex-col gap-3 border-b border-accent-1 pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-base bg-accent-1 px-2 py-0.5 text-xs text-text/80">
              {article.category}
            </span>
            <time dateTime={article.publishedAt} className="text-xs text-text/60">
              {formatNewsDate(article.publishedAt)}
            </time>
          </div>
          <h1 className="text-xl font-semibold leading-snug text-text sm:text-2xl">
            {article.title}
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          {article.body.map((paragraph, index) => (
            <p key={index} className="text-sm leading-relaxed text-text/80">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
