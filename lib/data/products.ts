import catalog from "./joyplan-catalog.json";
import { getCategoryBySlug, type CategorySlug } from "./categories";

/**
 * 商品マスタ。株式会社Joyプランの公開カタログ
 * （https://www.joy-plan.com/list.php）を取り込む。
 * 卸の販売価格は会員限定のため、price は公開されている希望小売価格。
 * 未公開の商品は price が null。
 */

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  name: string;
  sku: string;
  jan: string;
  priceLabel: string;
  price: number | null;
}

export interface Product {
  id: string;
  sourceId: number;
  sourceUrl: string;
  sku: string;
  name: string;
  category: CategorySlug;
  price: number | null;
  priceLabel: string | null;
  imageUrl: string;
  images: string[];
  reviewCount: number;
  rating: number;
  description: string;
  features: string[];
  howToUse?: string;
  specs: ProductSpec[];
  labels: string[];
  jan: string;
  variants: ProductVariant[];
  recommended: boolean;
  isNew: boolean;
  salesRank: number;
  arrivalRank: number;
  releasedAt: string;
}

/**
 * 仕入先で価格が公開されていない商品に当てる仮の税込価格。
 * 同シリーズの希望小売価格や一般的な業務用機器の相場から決めた目安で、実際の価格ではない。
 * カタログを取り直しても消えないよう、JSONではなくここで上書きする。
 */
const PROVISIONAL_PRICES: Record<string, number> = {
  "jp-8": 19800, // PPエッセンス（業務用導入液）
  "jp-150": 19800, // PPエッセンス
  "jp-53": 16500, // JTE-Pro（業務用導入液）
  "jp-151": 16500, // JTE-Pro
  "jp-20": 16500, // JCE-Pro（業務用導入液）
  "jp-148": 16500, // JCE-Pro
  "jp-5": 3300, // 導入液トライアルセット
  "jp-143": 330, // ヴィヴォアスリートコスメ UVサンプル
  "jp-55": 9900, // 美・Will Mパック 6個セット
  "jp-124": 16500, // COLOR MAGIC（カラー剤用ハンドミキサー）
  "jp-90": 550000, // HYDRO SPLASH
  "jp-92": 880000, // ReSkin DeviceII
  "jp-164": 1320000, // Rechica Slim 5in1
  "jp-88": 1650000, // ReShot pro（業務用脱毛機）
  "jp-127": 1980000, // 3Bスカルプト1チェア
  "jp-89": 2178000, // HERCULES（電磁パルス痩身機）
  "jp-123": 3850000, // 3Bスカルプト4ハンドル・3Bチェア
};

const PROVISIONAL_PRICE_LABEL = "税込";

/**
 * 仕入先カタログでは「スキンケア」にまとめられている商品のうち、
 * メイクアップ・美容機器・ヘア&ボディに当たるものをサイトのカテゴリへ振り直す。
 */
const CATEGORY_OVERRIDES: Record<string, CategorySlug> = {
  // メイクアップ
  "jp-33": "makeup", // ビオファンデーション
  "jp-34": "makeup", // ビオモイストファンデーション
  "jp-40": "makeup", // デイプロテクション（化粧下地）
  "jp-66": "makeup", // トランスルーセントブロックパウダー
  "jp-67": "makeup", // ジェルアイライナー
  "jp-68": "makeup", // デザイニングフェイスカラーEX
  "jp-69": "makeup", // エクステンションマスカラ ビューティーチャージEX
  "jp-73": "makeup", // カラーマジックエッセンスルージュ
  "jp-130": "makeup", // エクステンションマスカラ セラムビューティーアップ
  // 美容機器
  "jp-87": "device", // ReShot
  "jp-88": "device", // ReShot pro
  "jp-89": "device", // HERCULES
  "jp-90": "device", // HYDRO SPLASH
  "jp-92": "device", // ReSkin DeviceII
  "jp-115": "device", // TENS Beauty Mask
  "jp-123": "device", // 3Bスカルプト4ハンドル・3Bチェア
  "jp-127": "device", // 3Bスカルプト1チェア
  "jp-164": "device", // Rechica Slim 5in1
  // ヘア&ボディ
  "jp-64": "hairbody", // ジャミーラホームキレックススムーサー
  "jp-120": "hairbody", // Recovery Tab（入浴料）
  "jp-124": "hairbody", // COLOR MAGIC（カラー剤用ミキサー）
};

/**
 * 取得スクリプト（scripts/fetch-joyplan-catalog.mjs の guessCategory）が付ける分類を
 * サイトのカテゴリへ対応させる。アロマ・フレグランスの専用カテゴリはないため、ヘア&ボディに含める。
 */
const CATALOG_CATEGORY_MAP: Record<string, CategorySlug> = {
  skincare: "skincare",
  hairbody: "hairbody",
  aroma: "hairbody",
};

export const products: Product[] = catalog.products.flatMap((item) => {
  // サプリメント等のインナーケア商品は取り扱わない
  if (item.category === "innercare") return [];
  const catalogCategory = CATALOG_CATEGORY_MAP[item.category];
  if (!catalogCategory) {
    throw new Error(`未知のカテゴリです: ${item.id} ${item.category}`);
  }
  const category = CATEGORY_OVERRIDES[item.id] ?? catalogCategory;

  const provisional = item.price == null ? PROVISIONAL_PRICES[item.id] : undefined;
  const price = provisional ?? item.price;
  const priceLabel = provisional != null ? PROVISIONAL_PRICE_LABEL : item.priceLabel;

  return [{
    id: item.id,
    sourceId: item.sourceId,
    sourceUrl: item.sourceUrl,
    sku: item.sku,
    name: item.name,
    category,
    price,
    priceLabel,
    imageUrl: item.imageUrl,
    images: item.images,
    reviewCount: item.reviewCount,
    rating: item.rating,
    description: item.description,
    features: item.features,
    howToUse: item.howToUse || undefined,
    specs: item.specs.map((spec) => ({
      label: spec.label,
      value: spec.value.replaceAll("\r\n", "\n"),
    })),
    labels: item.labels,
    jan: item.jan,
    variants: provisional == null
      ? item.variants
      : item.variants.map((variant) => ({
        ...variant,
        price: variant.price ?? provisional,
        priceLabel: variant.priceLabel || PROVISIONAL_PRICE_LABEL,
      })),
    recommended: item.recommended,
    isNew: item.isNew,
    salesRank: item.salesRank,
    arrivalRank: item.arrivalRank,
    releasedAt: item.releasedAt,
  }];
});

export function isPriced(product: Product): product is Product & { price: number } {
  return product.price != null;
}

/** カードや詳細に添える価格の注記。公開ラベルに税込とあるものだけ税込と出す。 */
export function productPriceNote(product: Product): string | undefined {
  if (!isPriced(product)) return undefined;
  if (product.priceLabel?.includes("税込")) return "税込";
  return product.priceLabel ?? undefined;
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

/**
 * 仕入先の仕様項目を、商品詳細で見せる名前に読み替える。
 * 生産地には「シャンプー」「美容液」などの用途、素材には全成分が入っている。
 */
const DETAIL_LABELS: Record<string, string> = {
  生産地: "用途",
  素材: "成分",
  注意事項: "注意事項",
};

const DETAIL_ORDER = ["用途", "成分", "注意事項"];

export function getProductDetailSections(
  product: Product,
): { label: string; value: string }[] {
  const sections = new Map<string, string>();
  for (const spec of product.specs) {
    const label = DETAIL_LABELS[spec.label];
    const value = spec.value.trim();
    if (label && value) sections.set(label, value);
  }
  return DETAIL_ORDER.filter((label) => sections.has(label)).map((label) => ({
    label,
    value: sections.get(label) ?? "",
  }));
}

const HIDDEN_SPEC_LABELS = new Set(["商品管理番号"]);

/** 用途・成分・注意事項以外の仕様（容量など）。商品管理番号は表示しない。 */
export function getProductOtherSpecs(product: Product): ProductSpec[] {
  return product.specs.filter(
    (spec) =>
      !DETAIL_LABELS[spec.label] &&
      !HIDDEN_SPEC_LABELS.has(spec.label) &&
      spec.value.trim(),
  );
}

/** 商品詳細のギャラリー。この商品自身の画像だけを返す。 */
export function getProductGallery(product: Product): string[] {
  if (product.images.length > 0) return product.images;
  return product.imageUrl ? [product.imageUrl] : [];
}

/** 同カテゴリの関連商品（自分自身を除く）を返す */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return getProductsByCategory(product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, limit);
}

/** 新着製品。仕入先カタログの「新着順」を用いる。 */
export function getNewArrivalProducts(limit = 12): Product[] {
  return [...products].sort((a, b) => a.arrivalRank - b.arrivalRank).slice(0, limit);
}

/**
 * 検索結果ページ用：商品名・説明・品番・特徴・仕様に対する部分一致検索（大文字小文字区別なし）。
 * 検索語が空文字の場合は空配列を返す。
 */
export function searchProducts(query: string): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return [];
  }

  return products.filter((product) => {
    const category = getCategoryBySlug(product.category);
    const haystack = [
      product.name,
      product.sku,
      product.description,
      product.category,
      category?.name ?? "",
      category?.shortName ?? "",
      ...product.features,
      ...product.labels,
      ...product.specs.flatMap((spec) => [spec.label, spec.value]),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
