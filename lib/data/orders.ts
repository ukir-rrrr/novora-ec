import type { PurchasePlan } from "@/components/SubscriptionToggle";
import { getProductById, type Product } from "./products";

/**
 * ============================================================================
 * 【重要】このファイルはマイページ「購入履歴」表示用のモックデータです。
 * ============================================================================
 * NOVORAは現時点でバックエンドAPI/DBを持たないモックMVPのため、実際の注文レコードは
 * どこにも存在しません。ここに定義した配列は、lib/auth-context.tsxのダミー認証で
 * ログインした「あるユーザー」が過去に注文したものと仮定して表示するための固定データで、
 * 実際の注文処理（app/checkout配下）の結果とは連動していません。
 * 本番実装時は、ログイン中ユーザーの注文をバックエンドAPIから取得する処理に置き換える
 * 必要があります。
 * ============================================================================
 */

export type OrderStatus = "処理中" | "発送済み" | "配達完了";

export interface OrderItem {
  productId: string;
  quantity: number;
  plan: PurchasePlan;
  /** 購入時点の税込単価。現在の商品マスタの価格が変動しても、注文時点の金額をそのまま表示するために保持する。 */
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  orderedAt: string;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  shippingFee: number;
  total: number;
}

export const mockOrders: Order[] = [
  {
    id: "NV20260805-0004",
    orderedAt: "2026-08-05",
    status: "処理中",
    items: [
      { productId: "aroma-04", quantity: 1, plan: "once", priceAtPurchase: 3600 },
      { productId: "hairbody-03", quantity: 1, plan: "once", priceAtPurchase: 2600 },
    ],
    subtotal: 6200,
    shippingFee: 600,
    total: 6800,
  },
  {
    id: "NV20260801-0001",
    orderedAt: "2026-08-01",
    status: "配達完了",
    items: [
      { productId: "skincare-01", quantity: 1, plan: "once", priceAtPurchase: 3200 },
      { productId: "innercare-04", quantity: 2, plan: "once", priceAtPurchase: 3400 },
    ],
    subtotal: 10000,
    shippingFee: 600,
    total: 10600,
  },
  {
    id: "NV20260715-0002",
    orderedAt: "2026-07-15",
    status: "発送済み",
    items: [
      { productId: "hairbody-02", quantity: 1, plan: "subscription", priceAtPurchase: 3800 },
      { productId: "aroma-01", quantity: 1, plan: "once", priceAtPurchase: 2400 },
    ],
    subtotal: 6200,
    shippingFee: 600,
    total: 6800,
  },
  {
    id: "NV20260628-0003",
    orderedAt: "2026-06-28",
    status: "配達完了",
    items: [
      { productId: "skincare-02", quantity: 1, plan: "subscription", priceAtPurchase: 5400 },
      { productId: "innercare-01", quantity: 2, plan: "once", priceAtPurchase: 4200 },
    ],
    subtotal: 13800,
    shippingFee: 0,
    total: 13800,
  },
];

/** 注文内の商品行に対応する商品マスタの情報を返す（商品マスタに存在しない場合はundefined）。 */
export function getOrderItemProduct(item: OrderItem): Product | undefined {
  return getProductById(item.productId);
}
