import Image from "next/image";
import Link from "next/link";
import type { CartItem } from "@/lib/cart-context";
import type { Product } from "@/lib/data/products";
import PriceTag from "./PriceTag";
import QuantitySelector from "./QuantitySelector";

interface CartItemRowProps {
  item: CartItem;
  product: Product;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

/** カートページの商品1行分（画像・商品名・購入プラン・数量変更・削除・小計）を表示する。 */
export default function CartItemRow({
  item,
  product,
  onQuantityChange,
  onRemove,
}: CartItemRowProps) {
  const lineTotal = product.price * item.quantity;

  return (
    <div className="flex gap-3 border-b border-accent-1 py-5 first:pt-0 last:border-b-0 sm:gap-4 sm:py-6">
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-base bg-accent-2 sm:w-28"
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="112px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link
              href={`/products/${product.id}`}
              className="text-sm font-medium text-text transition-colors hover:text-main sm:text-base"
            >
              {product.name}
            </Link>
            <span className="mt-1 block w-fit rounded-base bg-accent-1 px-2 py-0.5 text-xs text-text/80">
              {item.plan === "subscription" ? "定期便" : "都度購入"}
            </span>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`${product.name}をカートから削除`}
            className="shrink-0 text-xs text-text/50 underline-offset-2 transition-colors hover:text-main hover:underline"
          >
            削除
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <QuantitySelector value={item.quantity} onChange={onQuantityChange} />
          <PriceTag price={lineTotal} className="text-sm sm:text-base" />
        </div>
      </div>
    </div>
  );
}
