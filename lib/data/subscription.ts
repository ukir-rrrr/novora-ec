import { getProductById, type Product } from "./products";

export interface SubscriptionBenefit {
  title: string;
  description: string;
}

/** 定期便のメリット紹介（本文に具体的な割引率等の数値指定はないため、一般的な訴求表現に留める） */
export const subscriptionBenefits: SubscriptionBenefit[] = [
  {
    title: "お得な特典付き",
    description:
      "定期便でご購入いただくと、都度購入よりもお得な特典をご用意しています。詳細は各商品ページをご確認ください。",
  },
  {
    title: "送料の優遇",
    description:
      "定期便のお届けには送料優遇を適用しています。毎回の注文の手間なく、いつも使うアイテムを切らさずにお届けします。",
  },
  {
    title: "お届けサイクルを選べる",
    description:
      "商品の使用ペースに合わせて、お届けの周期をご自身のライフスタイルに合わせて選択いただけます。",
  },
  {
    title: "いつでも休止・解約OK",
    description:
      "ご継続が難しくなった場合も、マイページからいつでも休止・解約が可能です。長期契約の縛りはありません。",
  },
];

export interface SubscriptionFaq {
  question: string;
  answer: string;
}

/** 定期便に関する簡易FAQ */
export const subscriptionFaqs: SubscriptionFaq[] = [
  {
    question: "定期便はいつでも休止・解約できますか？",
    answer:
      "はい、いつでも休止・解約が可能です。マイページの定期便管理ページからお手続きいただけます。",
  },
  {
    question: "お届けサイクルの変更はできますか？",
    answer:
      "はい、マイページからお届けサイクルの変更をお申し込みいただけます。ライフスタイルの変化に合わせて調整してください。",
  },
  {
    question: "定期便の解約に費用はかかりますか？",
    answer:
      "解約に費用は発生しません。長期契約の縛りもございませんので、安心してお申し込みいただけます。",
  },
  {
    question: "定期便はどの商品でも申し込めますか？",
    answer:
      "各商品の詳細ページにて「定期便」がご案内されている商品でお申し込みいただけます。ご希望の商品ページでご確認ください。",
  },
];

/** 定期便ページで紹介するピックアップ商品のID一覧（各カテゴリから1点ずつ） */
const pickupProductIds = ["skincare-02", "innercare-01", "hairbody-01", "aroma-01"];

/** 定期便対象のピックアップ商品を返す */
export function getSubscriptionPickupProducts(): Product[] {
  return pickupProductIds
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));
}
