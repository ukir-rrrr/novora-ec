export type CategorySlug = "skincare" | "innercare" | "hairbody" | "aroma";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
}

export const categories: Category[] = [
  {
    slug: "skincare",
    name: "スキンケア",
    shortName: "スキンケア",
    description: "化粧水・美容液・クリーム・クレンジングなど、自然由来成分で肌をやさしく整えるアイテム。",
  },
  {
    slug: "innercare",
    name: "インナーケア",
    shortName: "インナーケア",
    description: "サプリメント・スムージーなど、内側から美と健康をサポートするアイテム。",
  },
  {
    slug: "hairbody",
    name: "ヘア&ボディケア",
    shortName: "ヘア&ボディ",
    description: "シャンプー・トリートメント・ボディソープなど、頭皮や肌にやさしいケアアイテム。",
  },
  {
    slug: "aroma",
    name: "アロマ&フレグランス",
    shortName: "アロマ",
    description: "アロマオイル・ルームフレグランスなど、日々の暮らしに寄り添う香りのアイテム。",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
