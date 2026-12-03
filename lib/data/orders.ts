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
      { productId: "jp-4", quantity: 1, plan: "once", priceAtPurchase: 2420 },
      { productId: "jp-106", quantity: 1, plan: "once", priceAtPurchase: 3278 },
    ],
    subtotal: 5698,
    shippingFee: 600,
    total: 6298,
  },
  {
    id: "NV20260801-0001",
    orderedAt: "2026-08-01",
    status: "配達完了",
    items: [
      { productId: "jp-163", quantity: 1, plan: "once", priceAtPurchase: 2970 },
      { productId: "jp-79", quantity: 2, plan: "once", priceAtPurchase: 5720 },
    ],
    subtotal: 14410,
    shippingFee: 0,
    total: 14410,
  },
  {
    id: "NV20260715-0002",
    orderedAt: "2026-07-15",
    status: "発送済み",
    items: [
      { productId: "jp-3", quantity: 1, plan: "subscription", priceAtPurchase: 4620 },
      { productId: "jp-132", quantity: 1, plan: "once", priceAtPurchase: 4290 },
    ],
    subtotal: 8910,
    shippingFee: 600,
    total: 9510,
  },
  {
    id: "NV20260628-0003",
    orderedAt: "2026-06-28",
    status: "配達完了",
    items: [
      { productId: "jp-9", quantity: 1, plan: "subscription", priceAtPurchase: 2750 },
      { productId: "jp-119", quantity: 2, plan: "once", priceAtPurchase: 2980 },
    ],
    subtotal: 8710,
    shippingFee: 600,
    total: 9310,
  },
];

/** 注文内の商品行に対応する商品マスタの情報を返す（商品マスタに存在しない場合はundefined）。 */
export function getOrderItemProduct(item: OrderItem): Product | undefined {
  return getProductById(item.productId);
}
