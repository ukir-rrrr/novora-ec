import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { notFound } from "next/navigation";
import { formatNewsDate, getNewsById, newsArticles } from "@/lib/data/news";

export function generateStaticParams() {
  return newsArticles.map((article) => ({ id: article.id }));
}

export async function generateMetadata(
  props: PageProps<"/news/[id]">,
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
        className="mb-6 inline-flex items-center gap-1 text-xs text-text/70 transition-colors hover:text-main sm:mb-10"
      >
        ← お知らせ一覧へ戻る
      </Link>

      <article>
        <SectionHeading as="h1" eyebrow="News" title={article.title} />
        <div className="mb-6 mt-4 flex flex-wrap items-center gap-3 border-b border-accent-1 pb-6">
          <span className="rounded-base border border-accent-1 px-2 py-0.5 text-xs tracking-wider text-gold">
            {article.category}
          </span>
          <time dateTime={article.publishedAt} className="text-xs text-text/70">
            {formatNewsDate(article.publishedAt)}
          </time>
        </div>

        <div className="flex flex-col gap-4">
          {article.body.map((paragraph, index) => (
            <p key={index} className="text-sm leading-loose text-text/80">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
