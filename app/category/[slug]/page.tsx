import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, getCategoryBySlug } from "@/lib/data/categories";
import { getProductsByCategory } from "@/lib/data/products";
import SectionHeading from "@/components/SectionHeading";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata(
  props: PageProps<"/category/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { title: "カテゴリが見つかりません | NOVORA" };
  }

  return {
    title: `${category.name} | NOVORA`,
    description: category.description,
  };
}

export default async function CategoryPage(props: PageProps<"/category/[slug]">) {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(category.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 flex items-center justify-between gap-6 rounded-base bg-surface px-6 py-8 sm:mb-16 sm:px-10 sm:py-10">
        <SectionHeading
          as="h1"
          eyebrow={category.label}
          title={category.name}
          description={category.description}
        />
        <div className="relative hidden aspect-[4/5] shrink-0 overflow-hidden rounded-base sm:block sm:w-24 lg:w-32">
          <Image
            src={category.bannerImage}
            alt=""
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-text/70">
          現在このカテゴリの取り扱い商品はありません。
        </p>
      )}
    </div>
  );
}
