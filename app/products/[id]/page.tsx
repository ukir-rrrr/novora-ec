import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import PriceTag from "@/components/PriceTag";
import ProductCard from "@/components/ProductCard";
import ProductPurchaseForm from "@/components/ProductPurchaseForm";
import StarRating from "@/components/StarRating";
import { getCategoryBySlug } from "@/lib/data/categories";
import {
  getProductById,
  getProductGallery,
  getRelatedProducts,
  products,
} from "@/lib/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata(
  props: PageProps<"/products/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const product = getProductById(id);

  if (!product) {
    return { title: "商品が見つかりません | NOVORA" };
  }

  return {
    title: `${product.name} | NOVORA`,
    description: product.description,
  };
}

export default async function ProductDetailPage(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const gallery = getProductGallery(product);
  const relatedProducts = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {category && (
        <Link
          href={`/category/${category.slug}`}
          className="mb-6 inline-flex items-center gap-1 text-xs text-text/60 transition-colors hover:text-main sm:mb-10"
        >
          ← {category.name}一覧へ戻る
        </Link>
      )}

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ImageGallery images={gallery} alt={product.name} />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="w-fit rounded-base bg-accent-1 px-2 py-0.5 text-xs text-text/80 transition-colors hover:bg-accent-1/70"
              >
                {category.shortName}
              </Link>
            )}
            <h1 className="text-2xl font-semibold text-text sm:text-3xl">{product.name}</h1>
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            <PriceTag price={product.price} className="text-xl" />
          </div>

          <p className="text-sm leading-relaxed text-text/80">{product.description}</p>

          <ProductPurchaseForm productId={product.id} price={product.price} />
        </div>
      </div>

      {(product.features?.length || product.howToUse) && (
        <div className="mt-16 grid gap-10 border-t border-accent-1 pt-10 sm:mt-24 sm:grid-cols-2 sm:gap-16 sm:pt-16">
          {product.features && product.features.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text">特徴</h2>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed text-text/80">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-main" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.howToUse && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text">使い方</h2>
              <p className="text-sm leading-relaxed text-text/80">{product.howToUse}</p>
            </div>
          )}
        </div>
      )}

      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-24">
          <h2 className="mb-6 text-xl font-semibold text-text sm:text-2xl">関連商品</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
