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
  { src: "/images/common/hero_01.jpg", alt: "NOVORA メインビジュアル 1" },
  { src: "/images/common/hero_02.jpg", alt: "NOVORA メインビジュアル 2" },
  { src: "/images/common/hero_03.jpg", alt: "NOVORA メインビジュアル 3" },
  { src: "/images/common/hero_04.jpg", alt: "NOVORA メインビジュアル 4" },
] as const;

/** カテゴリ導線用の代表画像（各カテゴリの1点目） */
export const categoryBannerImages: Record<string, string> = {
  skincare: "/images/products/skincare/01.jpg",
  innercare: "/images/products/innercare/01.jpg",
  hairbody: "/images/products/hairbody/01.jpg",
  aroma: "/images/products/aroma/01.jpg",
};
