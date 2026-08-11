"use client";

import { useMemo, useState } from "react";
import PriceTag from "./PriceTag";
import QuantitySelector from "./QuantitySelector";
import SubscriptionToggle, { type PurchasePlan } from "./SubscriptionToggle";
import { useCart } from "@/lib/cart-context";

interface ProductPurchaseFormProps {
  productId: string;
  price: number;
}

/**
 * 商品詳細ページの購入UI（数量選択・都度購入/定期便トグル・カート追加ボタン）。
 * カートへの追加はlib/cart-context.tsxのグローバルなカート状態（localStorage永続化）
 * に対して行われ、サーバーへの送信・決済処理は行わない。
 */
export default function ProductPurchaseForm({
  productId,
  price,
}: ProductPurchaseFormProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [plan, setPlan] = useState<PurchasePlan>("once");
  const [added, setAdded] = useState(false);

  const subtotal = useMemo(() => price * quantity, [price, quantity]);

  const handleQuantityChange = (next: number) => {
    setQuantity(next);
    setAdded(false);
  };

  const handlePlanChange = (next: PurchasePlan) => {
    setPlan(next);
    setAdded(false);
  };

  const handleAddToCart = () => {
    addItem(productId, quantity, plan);
    setAdded(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm font-medium text-text">購入方法</p>
        <SubscriptionToggle value={plan} onChange={handlePlanChange} />
      </div>

      <div className="flex items-center gap-4">
        <p className="text-sm font-medium text-text">数量</p>
        <QuantitySelector value={quantity} onChange={handleQuantityChange} />
      </div>

      <div className="flex items-center justify-between rounded-base bg-accent-1/40 px-4 py-4">
        <span className="text-sm text-text/70">小計</span>
        <PriceTag price={subtotal} className="text-lg" />
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        data-product-id={productId}
        data-plan={plan}
        data-quantity={quantity}
        className="w-full rounded-base bg-main px-6 py-3 text-center text-sm font-semibold text-accent-2 transition-colors hover:bg-main-dark"
      >
        カートに追加する
      </button>

      {added && (
        <p role="status" className="text-sm text-main">
          カートに追加しました。（{plan === "subscription" ? "定期便" : "都度購入"} / 数量{quantity}）
        </p>
      )}
    </div>
  );
}
