/**
 * TOPページ専用のモック導線・ピックアップ定義。
 * 商品本体は lib/data/products.ts、お知らせは lib/data/news.ts を参照する。
 */

import { getProductById, type Product } from "./products";

/** おすすめ製品（3〜4件）の商品ID */
const recommendedProductIds = [
  "skincare-01",
  "innercare-01",
  "hairbody-02",
  "aroma-02",
];

export function getRecommendedProducts(): Product[] {
  return recommendedProductIds
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));
}

export interface ShoppingGuideItem {
  title: string;
  description: string;
  href: string;
}

/** ショッピングガイド（送料・お届け・お支払い）簡易案内 */
export const shoppingGuideItems: ShoppingGuideItem[] = [
  {
    title: "送料",
    description: "税込11,000円以上で送料無料。未満は本州600円、四国・九州・北海道・沖縄1,000円（税込）。",
    href: "/guide#shipping",
  },
  {
    title: "お届け",
    description: "ご購入手続き完了後、通常2〜3営業日で発送。天候・在庫により前後する場合があります。",
    href: "/guide#shipping",
  },
  {
    title: "お支払い",
    description: "クレジットカード、コンビニ決済、銀行振込に対応しています。",
    href: "/guide#payment",
  },
];

/** TOPヒーロー自動切り替え用画像（16:9 / 1600x900） */
export const heroImages = [
  { src: "/images/common/hero_01V1.jpg", alt: "NOVORA メインビジュアル 1" },
  { src: "/images/common/hero_02V1.jpg", alt: "NOVORA メインビジュアル 2" },
  { src: "/images/common/hero_03V1.jpg", alt: "NOVORA メインビジュアル 3" },
  { src: "/images/common/hero_04V1.jpg", alt: "NOVORA メインビジュアル 4" },
] as const;

/** カテゴリ導線用バナー（TOP「カテゴリから探す」） */
export const categoryBannerImages: Record<string, string> = {
  skincare: "/images/common/category_skincareV1.jpg",
  innercare: "/images/common/category_innercareV1.jpg",
  hairbody: "/images/common/category_hairbodyV1.jpg",
  aroma: "/images/common/category_aromaV1.jpg",
};
