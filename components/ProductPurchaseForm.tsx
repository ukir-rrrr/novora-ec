"use client";

import { useMemo, useState } from "react";
import PriceTag from "./PriceTag";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "@/lib/cart-context";

interface ProductPurchaseFormProps {
  productId: string;
  price: number | null;
  priceNote?: string;
}

/**
 * 商品詳細ページの購入UI（数量選択・カート追加ボタン）。
 * カートへの追加はlib/cart-context.tsxのグローバルなカート状態（localStorage永続化）
 * に対して行われ、サーバーへの送信・決済処理は行わない。
 */
export default function ProductPurchaseForm({
  productId,
  price,
  priceNote,
}: ProductPurchaseFormProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const subtotal = useMemo(
    () => (price == null ? null : price * quantity),
    [price, quantity],
  );

  if (price == null) {
    return (
      <p className="text-sm leading-relaxed text-text/70">
        この商品の価格は公開されていません。購入をご希望の場合はお問い合わせください。
      </p>
    );
  }

  const handleQuantityChange = (next: number) => {
    setQuantity(next);
    setAdded(false);
  };

  const handleAddToCart = () => {
    addItem(productId, quantity, "once");
    setAdded(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <p className="text-sm font-medium text-text">数量</p>
        <QuantitySelector value={quantity} onChange={handleQuantityChange} />
      </div>

      <div className="flex items-center justify-between rounded-base bg-surface px-4 py-4">
        <span className="text-sm text-text/70">小計</span>
        <PriceTag price={subtotal} note={priceNote} className="text-lg" />
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        data-product-id={productId}
        data-quantity={quantity}
        className="w-full rounded-base bg-main px-6 py-3 text-center text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
      >
        カートに追加する
      </button>

      {added && (
        <p role="status" className="text-sm text-text">
          カートに追加しました。（数量{quantity}）
        </p>
      )}
    </div>
  );
}
