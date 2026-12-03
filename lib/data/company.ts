/**
 * 会社概要ページ用の情報。運営会社の名称・代表者・所在地は特定商取引法の表記
 * （lib/data/policies.ts）とフッターでも使うため、ここを唯一の定義元にする。
 */

export interface CompanyField {
  label: string;
  value: string;
}

export const operator = {
  name: "合同会社CORE ALIGN",
  representative: "山下 裕規子",
  address: "〒802-0814 福岡県北九州市小倉南区蜷田若園三丁目1番3号（107号室）",
  email: "info@novora.example",
} as const;

// 電話番号は当面非公開。公開するときは「所在地」の次に行を追加する。
export const companyOverview: CompanyField[] = [
  { label: "会社名", value: operator.name },
  { label: "代表者", value: operator.representative },
  { label: "所在地", value: operator.address },
  { label: "メール", value: operator.email },
  { label: "営業時間", value: "平日10:00〜17:00（土日祝休み）" },
  { label: "事業内容", value: "美容・ヘルスケア関連商品の企画・販売" },
];

export const companyIntro = {
  title: "会社概要",
  lead: "プロの確かさを、\n毎日の美しさに。",
  body: "合同会社CORE ALIGNは、サロン品質の美容商材を扱うオンラインショップ「NOVORA」を運営しています。エステサロンで選ばれている業務用コスメや美容機器を、サロンの皆さまにも、ご自宅でのケアにも、安心してお選びいただけるようお届けします。",
};
