import type { Metadata } from "next";
import Link from "next/link";
import Form from "next/form";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/data/categories";
import { searchProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "検索結果 | NOVORA",
  description: "NOVORAの商品をキーワードで検索できます。",
};

/** searchParamsのqを単一の文字列に正規化する（配列で渡された場合は先頭要素を使用） */
function extractQuery(searchParams: { [key: string]: string | string[] | undefined }): string {
  const raw = searchParams.q;
  if (Array.isArray(raw)) {
    return raw[0] ?? "";
  }
  return raw ?? "";
}

export default async function SearchPage(props: PageProps<"/search">) {
  const resolvedSearchParams = await props.searchParams;
  const query = extractQuery(resolvedSearchParams).trim();
  const products = query ? searchProducts(query) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col gap-5 sm:mb-16">
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-widest text-main">SEARCH</p>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">検索結果</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-text/70">
            商品名やキーワードからお探しの商品を検索できます。
          </p>
        </div>

        <Form action="/search" className="flex max-w-md gap-2">
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="商品名・キーワードで検索"
            aria-label="検索キーワード"
            className="w-full rounded-base border border-accent-1 bg-accent-2 px-3 py-2 text-sm text-text outline-none transition-colors focus:border-main"
          />
          <button
            type="submit"
            className="shrink-0 rounded-base bg-main px-5 py-2 text-sm font-medium text-accent-2 transition-colors hover:bg-main-dark"
          >
            検索
          </button>
        </Form>

        {query && (
          <p className="text-sm text-text/70">
            「{query}」の検索結果：{products.length}件
          </p>
        )}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-start gap-5 rounded-base bg-accent-1/50 px-6 py-10">
          <p className="text-sm text-text/80">
            {query
              ? "該当する商品が見つかりませんでした。別のキーワードでお試しください。"
              : "キーワードを入力して商品を検索してください。"}
          </p>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-wide text-text/60">
              カテゴリから探す
            </p>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="rounded-base border border-main px-4 py-2 text-sm text-main transition-colors hover:bg-main hover:text-accent-2"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
