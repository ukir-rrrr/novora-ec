/**
 * 会社概要ページ用のモック情報。
 * DESIGN.txt「会社情報（PLACEHOLDER）」に準拠。未確定項目はプレースホルダ表記のまま。
 */

export interface CompanyField {
  label: string;
  value: string;
}

export const companyOverview: CompanyField[] = [
  { label: "会社名", value: "株式会社NOVORA" },
  { label: "代表者", value: "[PLACEHOLDER]" },
  { label: "所在地", value: "[PLACEHOLDER]" },
  { label: "電話", value: "[PLACEHOLDER]" },
  { label: "メール", value: "info@novora.example" },
  { label: "営業時間", value: "平日10:00〜17:00（土日祝休み）" },
  { label: "事業内容", value: "美容・ヘルスケア関連商品の企画・販売" },
];

export const companyIntro = {
  title: "会社概要",
  lead: "自然の力で\nわたしをアップデートする",
  body: "株式会社NOVORAは、国産・自然由来原料を軸としたスキンケア・インナーケア・ヘア&ボディケア・アロマ&フレグランスをお届けするブランドです。続けやすさと誠実さを大切に、日々の習慣に寄り添うものづくりを目指しています。",
};
