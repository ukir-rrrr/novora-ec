export type CategorySlug = "skincare" | "makeup" | "hairbody" | "device";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  /** 英字の見出し（カテゴリバナー・ページ見出しのアイブロウに使う） */
  label: string;
  description: string;
  /** カテゴリバナー画像（4:5 / 800x1000）。scripts/generate-brand-images.mjs で生成 */
  bannerImage: string;
}

export const categories: Category[] = [
  {
    slug: "skincare",
    name: "スキンケア",
    shortName: "スキンケア",
    label: "Skincare",
    description: "洗顔・化粧水・美容液・クリーム・マスクなど、サロンでも使われるプロ仕様のスキンケア。",
    bannerImage: "/images/common/category_skincareV3.jpg",
  },
  {
    slug: "makeup",
    name: "メイクアップ",
    shortName: "メイク",
    label: "Makeup",
    description: "ファンデーション・マスカラ・リップなど、素肌を引き立てるメイクアイテム。",
    bannerImage: "/images/common/category_makeupV3.jpg",
  },
  {
    slug: "hairbody",
    name: "ヘア&ボディケア",
    shortName: "ヘア&ボディ",
    label: "Hair & Body",
    description: "シャンプー・スカルプケア・入浴料・ネイルケアなど、髪と体のためのケアアイテム。",
    bannerImage: "/images/common/category_hairbodyV3.jpg",
  },
  {
    slug: "device",
    name: "美容機器",
    shortName: "美容機器",
    label: "Beauty Device",
    description: "フェイシャル・ボディ・脱毛など、サロン導入向けの業務用機器とホームケア機器。",
    bannerImage: "/images/common/category_deviceV3.jpg",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
