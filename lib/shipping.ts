/**
 * 送料計算（DESIGN.txt / 特定商取引法セクション準拠）。
 * 11,000円（税込）以上は送料無料。未満は本州600円（税込）、
 * 四国・九州・北海道・沖縄は1,000円（税込）。
 * MVPのため地域選択UIは設けず、本州料金をデフォルトとして案内する簡易実装。
 */
export const FREE_SHIPPING_THRESHOLD = 11000;
export const HONSHU_SHIPPING_FEE = 600;
export const REMOTE_AREA_SHIPPING_FEE = 1000;

/** 送料が高い区分（四国・九州・北海道・沖縄）に該当する都道府県 */
export const REMOTE_SHIPPING_PREFECTURES = new Set<string>([
  "北海道",
  "徳島県",
  "香川県",
  "愛媛県",
  "高知県",
  "福岡県",
  "佐賀県",
  "長崎県",
  "熊本県",
  "大分県",
  "宮崎県",
  "鹿児島県",
  "沖縄県",
]);

export function calculateShippingFee(subtotal: number): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return HONSHU_SHIPPING_FEE;
}

/**
 * 配送先の都道府県まで分かっている場合（checkoutページ等）の送料計算。
 * 都道府県が未選択・不明な場合は本州料金を仮の金額として返す
 * （確定金額はサーバー側の注文確定処理で必ず再計算する。app/checkout/actions.ts参照）。
 */
export function calculateShippingFeeForPrefecture(
  subtotal: number,
  prefecture: string
): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return REMOTE_SHIPPING_PREFECTURES.has(prefecture)
    ? REMOTE_AREA_SHIPPING_FEE
    : HONSHU_SHIPPING_FEE;
}
