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
  getProductDetailSections,
  getProductGallery,
  getProductOtherSpecs,
  getRelatedProducts,
  productPriceNote,
  products,
} from "@/lib/data/products";
import SectionHeading from "@/components/SectionHeading";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata(
  props: PageProps<"/products/[id]">,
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

export default async function ProductDetailPage(
  props: PageProps<"/products/[id]">,
) {
  const { id } = await props.params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const gallery = getProductGallery(product);
  const detailSections = getProductDetailSections(product);
  const otherSpecs = getProductOtherSpecs(product);
  const relatedProducts = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {category && (
        <Link
          href={`/category/${category.slug}`}
          className="mb-6 inline-flex items-center gap-1 text-xs text-text/70 transition-colors hover:text-gold sm:mb-10"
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
                className="w-fit font-display text-sm font-medium uppercase tracking-[0.15em] text-gold transition-colors hover:text-main"
              >
                {category.label}
              </Link>
            )}
            <h1 className="text-2xl font-medium text-text sm:text-3xl">
              {product.name}
            </h1>
            {product.reviewCount > 0 ? (
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount}
              />
            ) : null}
            <PriceTag
              price={product.price}
              note={productPriceNote(product)}
              className="text-xl"
            />
            {product.variants.filter((variant) => variant.price != null)
              .length > 1 ? (
              <ul className="flex flex-col gap-1 text-sm text-text/70">
                {product.variants
                  .filter((variant) => variant.price != null)
                  .map((variant) => (
                    <li key={`${variant.sku}-${variant.name}`}>
                      {variant.name}　¥{variant.price?.toLocaleString()}
                    </li>
                  ))}
              </ul>
            ) : null}
          </div>

          <p className="text-sm leading-relaxed text-text/80">
            {product.description}
          </p>

          <ProductPurchaseForm
            productId={product.id}
            price={product.price}
            priceNote={productPriceNote(product)}
          />
        </div>
      </div>

      {(product.features?.length || product.howToUse) && (
        <div className="mt-16 grid gap-10 border-t border-accent-1 pt-10 sm:mt-24 sm:grid-cols-2 sm:gap-16 sm:pt-16">
          {product.features && product.features.length > 0 && (
            <div>
              <div className="mb-4">
                <SectionHeading eyebrow="Features" title="特徴" />
              </div>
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
              <div className="mb-4">
                <SectionHeading eyebrow="How to Use" title="使い方" />
              </div>
              <p className="text-sm leading-relaxed text-text/80">
                {product.howToUse}
              </p>
            </div>
          )}
        </div>
      )}

      {detailSections.length > 0 && (
        <section className="mt-16 border-t border-accent-1 pt-10 sm:mt-24 sm:pt-16">
          <div className="mb-4">
            <SectionHeading eyebrow="Details" title="商品情報" />
          </div>
          <dl className="flex flex-col">
            {detailSections.map((section) => (
              <div
                key={section.label}
                className="grid gap-1 border-b border-accent-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="text-sm font-medium text-text">
                  {section.label}
                </dt>
                <dd className="whitespace-pre-line text-sm leading-relaxed text-text/80">
                  {section.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {otherSpecs.length > 0 && (
        <section className="mt-10">
          <dl className="flex flex-col">
            {otherSpecs.map((spec) => (
              <div
                key={spec.label}
                className="grid gap-1 border-b border-accent-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="text-sm font-medium text-text">{spec.label}</dt>
                <dd className="whitespace-pre-line text-sm leading-relaxed text-text/80">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-24">
          <div className="mb-6">
            <SectionHeading eyebrow="Related" title="関連商品" />
          </div>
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
