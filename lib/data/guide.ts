/**
 * ご利用ガイド・FAQ用のモックコンテンツ。
 * 送料・返品・お届けは DESIGN.txt / lib/shipping.ts の方針に合わせる。
 */

export interface GuideSection {
  id: string;
  title: string;
  body: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

/** ご利用ガイドの主要セクション */
export const guideSections: GuideSection[] = [
  {
    id: "order",
    title: "ご注文方法",
    body: [
      "商品ページで数量と購入プラン（都度購入 / 定期便）を選択し、「カートに入れる」を押してください。",
      "カート内容をご確認のうえ、購入手続きへ進み、お届け先・お支払い方法を入力してご注文を完了します。",
      "会員登録なしでもご購入いただけますが、マイページで購入履歴や定期便を管理される場合は会員登録をおすすめします。",
    ],
  },
  {
    id: "payment",
    title: "お支払い方法",
    body: [
      "クレジットカード、コンビニ決済、銀行振込に対応しています（決済サービス：KOMOJU）。",
      "ご利用可能なブランドやお支払いタイミングは、購入手続き画面の案内をご確認ください。",
    ],
  },
  {
    id: "shipping",
    title: "送料・お届け",
    body: [
      "税込11,000円以上のご注文で送料無料です。",
      "11,000円未満の場合、本州は税込600円、四国・九州・北海道・沖縄は税込1,000円です。",
      "ご購入手続き完了後、通常2〜3営業日で発送いたします。天候・在庫状況により前後する場合があります。",
    ],
  },
  {
    id: "return",
    title: "返品・交換",
    body: [
      "商品到着後8日以内、未開封・未使用品に限り返品を受け付けます。",
      "お客様都合の返品に伴う送料はお客様負担となります。不良品・誤配送の場合は当社負担で対応します。",
      "返品をご希望の場合は、お問い合わせフォームよりご連絡ください。",
    ],
  },
  {
    id: "subscription",
    title: "定期便について",
    body: [
      "対象商品の詳細ページから、定期便プランをお選びいただけます。",
      "お届けサイクルの確認・休止・解約は、マイページの定期便管理からお手続きください。",
      "詳しくは定期便案内ページもあわせてご確認ください。",
    ],
  },
];

/** FAQ一覧（カテゴリ別にグルーピング可能なフラット配列） */
export const faqItems: FaqItem[] = [
  {
    id: "faq-order-01",
    category: "ご注文",
    question: "会員登録なしでも購入できますか？",
    answer:
      "はい、ゲスト購入も可能です。ただし購入履歴や定期便の管理には会員登録が必要です。",
  },
  {
    id: "faq-order-02",
    category: "ご注文",
    question: "注文内容の変更・キャンセルはできますか？",
    answer:
      "発送準備前であればお問い合わせフォームよりご連絡ください。発送後の変更・キャンセルはお受けできない場合があります。",
  },
  {
    id: "faq-shipping-01",
    category: "配送",
    question: "送料無料になる条件は？",
    answer: "税込11,000円以上のご注文で送料無料となります。",
  },
  {
    id: "faq-shipping-02",
    category: "配送",
    question: "届くまでどのくらいかかりますか？",
    answer:
      "ご購入手続き完了後、通常2〜3営業日で発送します。お届け日数は地域により異なります。",
  },
  {
    id: "faq-payment-01",
    category: "お支払い",
    question: "使える支払い方法は？",
    answer: "クレジットカード、コンビニ決済、銀行振込に対応しています。",
  },
  {
    id: "faq-return-01",
    category: "返品",
    question: "返品の条件を教えてください。",
    answer:
      "商品到着後8日以内、未開封・未使用品に限り返品を受け付けます。詳細はご利用ガイドの「返品・交換」をご確認ください。",
  },
  {
    id: "faq-sub-01",
    category: "定期便",
    question: "定期便はいつでも解約できますか？",
    answer:
      "はい、マイページの定期便管理からいつでも休止・解約が可能です。解約費用はかかりません。",
  },
  {
    id: "faq-account-01",
    category: "会員",
    question: "パスワードを忘れました。",
    answer:
      "パスワードをお忘れの場合は、お問い合わせフォームよりご連絡ください。本人確認のうえ、再設定のご案内をいたします。",
  },
];

export function getFaqCategories(): string[] {
  return [...new Set(faqItems.map((item) => item.category))];
}
