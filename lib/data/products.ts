import { getCategoryBySlug, type CategorySlug } from "./categories";

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  price: number;
  imageUrl: string;
  /** 商品詳細ギャラリー用（未指定時は同カテゴリ画像で補完） */
  images?: string[];
  reviewCount: number;
  rating: number;
  description: string;
  /** 特徴（商品詳細ページの「特徴」セクション用） */
  features?: string[];
  /** 使い方（商品詳細ページの「使い方」セクション用） */
  howToUse?: string;
  /** 発売日（ISO日付文字列）。新着製品ページの並び順に使用 */
  releasedAt: string;
}

export const products: Product[] = [
  // スキンケア
  {
    id: "skincare-01",
    name: "モイストローション",
    category: "skincare",
    price: 3200,
    imageUrl: "/images/products/skincare/01V1.jpg",
    images: [
      "/images/products/skincare/01V1.jpg",
      "/images/products/skincare/01V1_2.jpg",
      "/images/products/skincare/01V1_3.jpg",
    ],
    reviewCount: 128,
    rating: 4.6,
    description: "国産の自然由来成分を配合した、しっとり潤う保湿化粧水。",
    features: [
      "国産の自然由来保湿成分を高濃度配合",
      "とろみのあるテクスチャーでうるおいを角層にとどける",
      "無香料・無着色、低刺激処方",
    ],
    howToUse:
      "洗顔後、手のひらまたはコットンに適量をなじませ、顔全体にやさしく浸透させてください。",
    releasedAt: "2026-08-05",
  },
  {
    id: "skincare-02",
    name: "リペアセラム",
    category: "skincare",
    price: 5400,
    imageUrl: "/images/products/skincare/02V1.jpg",
    images: [
      "/images/products/skincare/02V1.jpg",
      "/images/products/skincare/02V1_2.jpg",
      "/images/products/skincare/02V1_3.jpg",
    ],
    reviewCount: 96,
    rating: 4.7,
    description: "発酵成分がハリと透明感をサポートする美容液。",
    features: [
      "発酵由来成分がハリと透明感をサポート",
      "少量でも伸びが良く肌になじみやすいテクスチャー",
      "デリケートな肌にも使いやすい低刺激設計",
    ],
    howToUse:
      "化粧水の後、1〜2プッシュを手に取り、気になる部分を中心に肌全体へ丁寧になじませてください。",
    releasedAt: "2026-06-20",
  },
  {
    id: "skincare-03",
    name: "リッチモイストクリーム",
    category: "skincare",
    price: 4800,
    imageUrl: "/images/products/skincare/03V1.jpg",
    images: [
      "/images/products/skincare/03V1.jpg",
      "/images/products/skincare/03V1_2.jpg",
      "/images/products/skincare/03V1_3.jpg",
    ],
    reviewCount: 74,
    rating: 4.5,
    description: "乾燥が気になる肌をやさしく包み込む濃密クリーム。",
    features: [
      "濃密なテクスチャーで乾燥から肌を守る",
      "保湿成分が角層にうるおいのヴェールを形成",
      "乾燥が気になる季節や部分使いにもおすすめ",
    ],
    howToUse: "スキンケアの最後に、適量を手に取り顔全体にやさしく広げてください。",
    releasedAt: "2026-07-15",
  },
  {
    id: "skincare-04",
    name: "ジェントルクレンジングバーム",
    category: "skincare",
    price: 3600,
    imageUrl: "/images/products/skincare/04V1.jpg",
    images: [
      "/images/products/skincare/04V1.jpg",
      "/images/products/skincare/04V1_2.jpg",
      "/images/products/skincare/04V1_3.jpg",
    ],
    reviewCount: 152,
    rating: 4.8,
    description: "メイクや汚れをやさしく落とすオーガニッククレンジングバーム。",
    features: [
      "オイルがバームに変化し、メイクや汚れをやさしく浮き上がらせる",
      "洗い上がりのつっぱり感を抑えた処方",
      "W洗顔不要でスキンケアの時短にも",
    ],
    howToUse:
      "適量を乾いた手のひらに取り、乾いた肌の上でオイル状になるまでなじませてから洗い流してください。",
    releasedAt: "2026-05-28",
  },

  // インナーケア
  {
    id: "innercare-01",
    name: "デイリービューティーサプリ",
    category: "innercare",
    price: 4200,
    imageUrl: "/images/products/innercare/01V1.jpg",
    images: [
      "/images/products/innercare/01V1.jpg",
      "/images/products/innercare/01V1_2.jpg",
      "/images/products/innercare/01V1_3.jpg",
    ],
    reviewCount: 210,
    rating: 4.4,
    description: "国産素材にこだわった、毎日続けやすい美容サプリメント。",
    features: [
      "国産素材にこだわった美容サプリメント",
      "毎日続けやすい小粒タイプ",
      "保存料・着色料不使用",
    ],
    howToUse: "1日2粒を目安に、水またはお湯とともにお召し上がりください。",
    releasedAt: "2026-08-09",
  },
  {
    id: "innercare-02",
    name: "グリーンスムージーミックス",
    category: "innercare",
    price: 2800,
    imageUrl: "/images/products/innercare/02V1.jpg",
    images: [
      "/images/products/innercare/02V1.jpg",
      "/images/products/innercare/02V1_2.jpg",
      "/images/products/innercare/02V1_3.jpg",
    ],
    reviewCount: 88,
    rating: 4.3,
    description: "野菜と発酵成分を組み合わせた置き換えスムージー。",
    features: [
      "野菜と発酵成分を組み合わせた置き換えスムージー",
      "水や牛乳、ヨーグルトなどと混ぜるだけの簡単調製",
      "1食あたり低カロリーで続けやすい",
    ],
    howToUse: "スプーン2杯を水または豆乳200mlに溶かしてお召し上がりください。",
    releasedAt: "2026-06-02",
  },
  {
    id: "innercare-03",
    name: "コラーゲンチャージドリンク",
    category: "innercare",
    price: 5200,
    imageUrl: "/images/products/innercare/03V1.jpg",
    images: [
      "/images/products/innercare/03V1.jpg",
      "/images/products/innercare/03V1_2.jpg",
      "/images/products/innercare/03V1_3.jpg",
    ],
    reviewCount: 65,
    rating: 4.6,
    description: "内側からハリを目指す、低分子コラーゲン配合ドリンク。",
    features: [
      "低分子コラーゲンを1本あたり高配合",
      "内側からハリを目指す美容ドリンク",
      "すっきりとした後味で飲みやすい",
    ],
    howToUse: "1日1本を目安に、そのまま、または冷やしてお召し上がりください。",
    releasedAt: "2026-07-30",
  },
  {
    id: "innercare-04",
    name: "腸活サポート乳酸菌",
    category: "innercare",
    price: 3400,
    imageUrl: "/images/products/innercare/04V1.jpg",
    images: [
      "/images/products/innercare/04V1.jpg",
      "/images/products/innercare/04V1_2.jpg",
      "/images/products/innercare/04V1_3.jpg",
    ],
    reviewCount: 140,
    rating: 4.5,
    description: "毎日のコンディションを整える乳酸菌配合サプリメント。",
    features: [
      "独自配合の乳酸菌で毎日のコンディションを整える",
      "腸内環境をサポートする食物繊維も配合",
      "飲み込みやすいソフトカプセルタイプ",
    ],
    howToUse: "1日1〜2粒を目安に、水またはお湯とともにお召し上がりください。",
    releasedAt: "2026-05-18",
  },

  // ヘア&ボディケア
  {
    id: "hairbody-01",
    name: "ボタニカルシャンプー",
    category: "hairbody",
    price: 3000,
    imageUrl: "/images/products/hairbody/01V1.jpg",
    images: [
      "/images/products/hairbody/01V1.jpg",
      "/images/products/hairbody/01V1_2.jpg",
      "/images/products/hairbody/01V1_3.jpg",
    ],
    reviewCount: 175,
    rating: 4.5,
    description: "頭皮環境をやさしく整える、植物由来のノンシリコンシャンプー。",
    features: [
      "植物由来洗浄成分を使用したノンシリコン処方",
      "頭皮環境をやさしく整える",
      "フローラルな香りが長く続く",
    ],
    howToUse:
      "髪を十分に濡らした後、適量を手に取り泡立てて頭皮をやさしく洗い、よく洗い流してください。",
    releasedAt: "2026-07-22",
  },
  {
    id: "hairbody-02",
    name: "リペアヘアトリートメント",
    category: "hairbody",
    price: 3800,
    imageUrl: "/images/products/hairbody/02V1.jpg",
    images: [
      "/images/products/hairbody/02V1.jpg",
      "/images/products/hairbody/02V1_2.jpg",
      "/images/products/hairbody/02V1_3.jpg",
    ],
    reviewCount: 102,
    rating: 4.6,
    description: "パサつく毛先までうるおいを届ける集中補修トリートメント。",
    features: [
      "パサつく毛先まで補修する集中ケア処方",
      "天然由来オイル配合でしっとりまとまる髪へ",
      "洗い流すタイプで使いやすい",
    ],
    howToUse:
      "シャンプー後、水気を軽く拭き取り、毛先を中心になじませ数分置いてから洗い流してください。",
    releasedAt: "2026-08-01",
  },
  {
    id: "hairbody-03",
    name: "モイストボディソープ",
    category: "hairbody",
    price: 2600,
    imageUrl: "/images/products/hairbody/03V1.jpg",
    images: [
      "/images/products/hairbody/03V1.jpg",
      "/images/products/hairbody/03V1_2.jpg",
      "/images/products/hairbody/03V1_3.jpg",
    ],
    reviewCount: 91,
    rating: 4.4,
    description: "肌をしっとり洗い上げる、低刺激処方のボディソープ。",
    features: [
      "低刺激処方で肌をしっとり洗い上げる",
      "もっちりとした泡立ちで肌への負担を軽減",
      "デリケートな肌にも使いやすい弱酸性",
    ],
    howToUse: "スポンジやタオルで泡立て、体全体をやさしく洗い、しっかりと洗い流してください。",
    releasedAt: "2026-06-10",
  },
  {
    id: "hairbody-04",
    name: "ボディミルクローション",
    category: "hairbody",
    price: 3200,
    imageUrl: "/images/products/hairbody/04V1.jpg",
    images: [
      "/images/products/hairbody/04V1.jpg",
      "/images/products/hairbody/04V1_2.jpg",
      "/images/products/hairbody/04V1_3.jpg",
    ],
    reviewCount: 58,
    rating: 4.3,
    description: "お風呂上がりの肌をなめらかに整えるボディミルク。",
    features: [
      "お風呂上がりの肌をなめらかに整える",
      "べたつかず、すっと肌になじむテクスチャー",
      "全身に使いやすいポンプタイプ",
    ],
    howToUse:
      "お風呂上がりに適量を手に取り、乾燥が気になる部分を中心に肌全体になじませてください。",
    releasedAt: "2026-05-25",
  },

  // アロマ&フレグランス
  {
    id: "aroma-01",
    name: "リラックスアロマオイル",
    category: "aroma",
    price: 2400,
    imageUrl: "/images/products/aroma/01V1.jpg",
    images: [
      "/images/products/aroma/01V1.jpg",
      "/images/products/aroma/01V1_2.jpg",
      "/images/products/aroma/01V1_3.jpg",
    ],
    reviewCount: 64,
    rating: 4.7,
    description: "一日の終わりに寄り添う、天然精油ブレンドのアロマオイル。",
    features: [
      "天然精油をブレンドした一日の終わりに寄り添う香り",
      "ディフューザーやアロマポットで使用可能",
      "落ち着いたボトルデザイン",
    ],
    howToUse: "ディフューザーに5〜10滴垂らし、香りをお楽しみください。",
    releasedAt: "2026-07-05",
  },
  {
    id: "aroma-02",
    name: "ルームフレグランスミスト",
    category: "aroma",
    price: 2900,
    imageUrl: "/images/products/aroma/02V1.jpg",
    images: [
      "/images/products/aroma/02V1.jpg",
      "/images/products/aroma/02V1_2.jpg",
      "/images/products/aroma/02V1_3.jpg",
    ],
    reviewCount: 47,
    rating: 4.5,
    description: "空間をやさしく満たす、ナチュラルなルームフレグランス。",
    features: [
      "空間をやさしく満たすナチュラルな香り",
      "布製品にも使いやすいミストタイプ",
      "アルコールを抑えた低刺激処方",
    ],
    howToUse: "20〜30cm離してお部屋やファブリックにひと吹きしてください。",
    releasedAt: "2026-08-10",
  },
  {
    id: "aroma-03",
    name: "アロマディフューザーオイル",
    category: "aroma",
    price: 3300,
    imageUrl: "/images/products/aroma/03V1.jpg",
    images: [
      "/images/products/aroma/03V1.jpg",
      "/images/products/aroma/03V1_2.jpg",
      "/images/products/aroma/03V1_3.jpg",
    ],
    reviewCount: 39,
    rating: 4.4,
    description: "ディフューザー専用に調香した、香り立ちの良いオイル。",
    features: [
      "ディフューザー専用に調香した香り立ちの良いオイル",
      "天然精油を使用した上質な香り",
      "少量でも香りが広がりやすい設計",
    ],
    howToUse: "ディフューザーの水に3〜5滴垂らしてご使用ください。",
    releasedAt: "2026-06-28",
  },
  {
    id: "aroma-04",
    name: "ハンドメイドアロマキャンドル",
    category: "aroma",
    price: 3600,
    imageUrl: "/images/products/aroma/04V1.jpg",
    images: [
      "/images/products/aroma/04V1.jpg",
      "/images/products/aroma/04V1_2.jpg",
      "/images/products/aroma/04V1_3.jpg",
    ],
    reviewCount: 55,
    rating: 4.8,
    description: "植物由来ワックスを使用した、ゆらぐ灯りのアロマキャンドル。",
    features: [
      "植物由来ワックスを使用したハンドメイドキャンドル",
      "ゆらぐ灯りとやさしい香りでリラックスタイムを演出",
      "燃焼時間約20時間",
    ],
    howToUse: "芯を5mm程度にカットしてから点火し、火の取り扱いには十分ご注意ください。",
    releasedAt: "2026-05-12",
  },
];

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

/**
 * 商品詳細ページのギャラリー用画像一覧を返す。
 * product.images があればそれを優先。なければ同カテゴリ画像で補完する。
 */
export function getProductGallery(product: Product): string[] {
  if (product.images && product.images.length > 0) {
    return product.images;
  }

  const sameCategoryImages = getProductsByCategory(product.category).map(
    (item) => item.imageUrl
  );
  const otherImages = sameCategoryImages.filter((url) => url !== product.imageUrl);
  return [product.imageUrl, ...otherImages];
}

/** 同カテゴリの関連商品（自分自身を除く）を返す */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return getProductsByCategory(product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, limit);
}

/**
 * 売上ランキング用の商品一覧を返す。
 * 売上データは未整備のため、レビュー件数（reviewCount）降順を
 * 売上ランキングの代替指標として用いる。
 */
export function getRankingProducts(limit = 10): Product[] {
  return [...products]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

/**
 * 新着製品一覧を返す。
 * releasedAt（発売日）の降順（新しい順）に並べ、直近の新着から指定件数を返す。
 */
export function getNewArrivalProducts(limit = 12): Product[] {
  return [...products]
    .sort((a, b) => new Date(b.releasedAt).getTime() - new Date(a.releasedAt).getTime())
    .slice(0, limit);
}

/**
 * 検索結果ページ用：商品名・説明・カテゴリ名に対する部分一致検索（大文字小文字区別なし）。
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
      product.description,
      product.category,
      category?.name ?? "",
      category?.shortName ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
