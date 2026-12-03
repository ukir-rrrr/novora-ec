/**
 * TOPページ専用のモック導線・ピックアップ定義。
 * 商品本体は lib/data/products.ts、お知らせは lib/data/news.ts を参照する。
 */

import { getProductById, type Product } from "./products";

/** おすすめ製品（8件）の商品ID */
const recommendedProductIds = ["jp-46", "jp-130", "jp-50", "jp-57", "jp-44", "jp-34", "jp-3", "jp-36"];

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

/** TOPヒーロー自動切り替えスライド（16:9 / 1600x900。右側に商品、左4割は余白） */
export const heroSlides = [
  {
    src: "/images/common/hero_01V3.jpg",
    alt: "NOVORA スキンケア メインビジュアル",
    label: "Skincare",
    caption: "スキンケア",
    href: "/category/skincare",
  },
  {
    src: "/images/common/hero_02V3.jpg",
    alt: "NOVORA 美容機器 メインビジュアル",
    label: "Beauty Device",
    caption: "美容機器",
    href: "/category/device",
  },
  {
    src: "/images/common/hero_03V3.jpg",
    alt: "NOVORA ヘア&ボディケア メインビジュアル",
    label: "Hair & Body",
    caption: "ヘア&ボディケア",
    href: "/category/hairbody",
  },
] as const;

/** TOP「サロンの方へ」セクションの文言 */
export const salonSection = {
  eyebrow: "For Salon",
  title: "サロンの方へ",
  description:
    "エステ・美容サロンでの美容機器の導入や、業務用コスメの仕様・ご利用条件について、担当者がご相談を承ります。",
  points: ["業務用美容機器の導入相談", "商品仕様・成分のご確認", "サロン向けのご利用条件のご案内"],
  primaryCta: { label: "美容機器を見る", href: "/category/device" },
  secondaryCta: { label: "導入・仕様のご相談", href: "/contact" },
};
