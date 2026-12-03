/**
 * News（お知らせ）ページ用のモックデータ。
 * TOPページの「お知らせ一覧（最新3件）」セクションでも getLatestNews() を利用する想定。
 */

export type NewsCategory = "お知らせ" | "キャンペーン" | "メンテナンス";

export interface NewsArticle {
  id: string;
  title: string;
  /** 公開日（ISO日付文字列） */
  publishedAt: string;
  category: NewsCategory;
  /** 本文（複数段落） */
  body: string[];
}

export const newsArticles: NewsArticle[] = [
  {
    id: "news-2026-1202",
    title: "年末年始の営業および発送スケジュールのお知らせ",
    publishedAt: "2026-12-02",
    category: "お知らせ",
    body: [
      "誠に勝手ながら、2026年12月26日（土）から2027年1月4日（月）まで年末年始休業とさせていただきます。",
      "2026年12月25日（金）正午までのご注文は年内に発送いたします。それ以降のご注文およびお問い合わせへのご返信は、2027年1月5日（火）より順次対応いたします。",
      "ご不便をおかけいたしますが、何卒ご理解いただけますと幸いです。",
    ],
  },
  {
    id: "news-2026-1201-open",
    title: "NOVORA オンラインショップ オープンのお知らせ",
    publishedAt: "2026-12-01",
    category: "お知らせ",
    body: [
      "サロン品質の美容商材をセレクトしてお届けするオンラインショップ「NOVORA」をオープンいたしました。",
      "「スキンケア」「メイクアップ」「ヘア&ボディケア」「美容機器」の4つのカテゴリから、エステサロンで使われている業務用コスメや美容機器をお選びいただけます。今後ともNOVORAをよろしくお願いいたします。",
    ],
  },
  {
    id: "news-2026-1201-fair",
    title: "冬のうるおいケアフェア開催のお知らせ",
    publishedAt: "2026-12-01",
    category: "キャンペーン",
    body: [
      "2026年12月1日（火）から12月25日（金）まで、空気が乾燥する季節に向けたスキンケアアイテムをご紹介する「冬のうるおいケアフェア」を開催いたします。",
      "対象商品や特典の詳細につきましては、公式サイトの特集ページにてご案内いたします。この機会にぜひご利用ください。",
    ],
  },
  {
    id: "news-2026-1201-device",
    title: "業務用美容機器の導入相談を受け付けています",
    publishedAt: "2026-12-01",
    category: "お知らせ",
    body: [
      "エステサロンさま向けに、フェイシャル・ボディ・脱毛などの業務用美容機器を取り扱っています。「美容機器」カテゴリからご覧いただけます。",
      "機器の仕様や導入についてのご相談は、お問い合わせフォームよりお気軽にご連絡ください。",
    ],
  },
];

/** 公開日（publishedAt）降順に並べたお知らせ一覧を返す */
export function getAllNews(): NewsArticle[] {
  return [...newsArticles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getNewsById(id: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.id === id);
}

/**
 * TOPページの「お知らせ一覧（最新3件）」等で使用する、最新N件取得用ヘルパー。
 */
export function getLatestNews(limit = 3): NewsArticle[] {
  return getAllNews().slice(0, limit);
}

/** 公開日（ISO日付文字列）を「2026.12.01」形式の表示用文字列に整形する */
export function formatNewsDate(publishedAt: string): string {
  return new Date(publishedAt)
    .toLocaleDateString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" })
    .replace(/\//g, ".");
}

/** 一覧カード用の抜粋テキストを返す（本文の先頭段落を指定文字数で切り詰める） */
export function getNewsExcerpt(article: NewsArticle, maxLength = 60): string {
  const lead = article.body[0] ?? "";
  return lead.length > maxLength ? `${lead.slice(0, maxLength)}…` : lead;
}
