import { getProductById, type Product } from "./products";

/**
 * ============================================================================
 * 【重要】このファイルはマイページ「定期便管理」表示用のモックデータです。
 * ============================================================================
 * NOVORAは現時点でバックエンドAPI/DBを持たないモックMVPのため、実際の定期便契約は
 * どこにも存在しません。ここに定義した配列は、lib/auth-context.tsxのダミー認証で
 * ログインした「あるユーザー」が契約中と仮定して表示するための固定データです。
 * app/mypage/subscription/page.tsxでの休止・解約・再開操作はこの配列自体を変更せず、
 * ページ内のクライアント側state（useState）のコピー上でのみ状態を切り替える簡易実装です。
 * 本番実装時は、契約情報の取得・更新をバックエンドAPI呼び出しに置き換える必要があります。
 * ============================================================================
 */

export type SubscriptionStatus = "有効" | "休止中" | "解約済み";
export type SubscriptionCycle = "2週間ごと" | "1ヶ月ごと" | "2ヶ月ごと";

export interface Subscription {
  id: string;
  productId: string;
  cycle: SubscriptionCycle;
  status: SubscriptionStatus;
  /** 次回お届け予定日（ISO日付文字列）。statusが「有効」の場合のみ意味を持つ。 */
  nextDeliveryDate: string;
  startedAt: string;
}

export const mockSubscriptions: Subscription[] = [
  {
    id: "SUB-0001",
    productId: "skincare-02",
    cycle: "1ヶ月ごと",
    status: "有効",
    nextDeliveryDate: "2026-09-05",
    startedAt: "2026-05-05",
  },
  {
    id: "SUB-0002",
    productId: "innercare-01",
    cycle: "2週間ごと",
    status: "休止中",
    nextDeliveryDate: "2026-08-20",
    startedAt: "2026-06-01",
  },
];

/** 定期便契約に対応する商品マスタの情報を返す（商品マスタに存在しない場合はundefined）。 */
export function getSubscriptionProduct(subscription: Subscription): Product | undefined {
  return getProductById(subscription.productId);
}
