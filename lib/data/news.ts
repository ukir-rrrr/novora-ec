/**
 * News（お知らせ）ページ用のモックデータ。
 * TOPページの「お知らせ一覧（最新3件）」セクションでも getLatestNews() を利用する想定。
 */

export type NewsCategory = "お知らせ" | "メディア掲載" | "キャンペーン" | "メンテナンス";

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
    id: "news-2026-0810",
    title: "新商品「リペアヘアトリートメント」発売のお知らせ",
    publishedAt: "2026-08-10",
    category: "お知らせ",
    body: [
      "このたびNOVORAより、新商品「リペアヘアトリートメント」を発売いたします。パサつく毛先までうるおいを届ける集中補修トリートメントで、天然由来オイルを配合しています。",
      "公式サイトのヘア&ボディケアカテゴリよりお求めいただけます。多くの方にお試しいただけますと幸いです。",
    ],
  },
  {
    id: "news-2026-0801",
    title: "夏の合わせ買いキャンペーン開催のお知らせ",
    publishedAt: "2026-08-01",
    category: "キャンペーン",
    body: [
      "2026年8月1日から8月31日まで、対象商品を2点以上ご購入いただいた方に特典をお届けする「夏の合わせ買いキャンペーン」を開催いたします。",
      "対象商品や特典の詳細につきましては、公式サイトの特集ページにてご案内いたします。この機会にぜひご利用ください。",
    ],
  },
  {
    id: "news-2026-0725",
    title: "システムメンテナンスのお知らせ",
    publishedAt: "2026-07-25",
    category: "メンテナンス",
    body: [
      "サービス品質向上のため、下記の日程でシステムメンテナンスを実施いたします。メンテナンス中は公式サイトへのアクセス、ご注文、マイページのご利用ができなくなります。",
      "実施日時：2026年7月28日（火）2:00〜5:00",
      "お客様にはご不便をおかけいたしますが、何卒ご理解いただけますと幸いです。",
    ],
  },
  {
    id: "news-2026-0715",
    title: "美容雑誌「Natural Beauty Style」にNOVORAが掲載されました",
    publishedAt: "2026-07-15",
    category: "メディア掲載",
    body: [
      "美容雑誌「Natural Beauty Style」8月号の特集「続けやすいナチュラルケア」にて、NOVORAの商品をご紹介いただきました。",
      "ブランドが大切にしている国産・自然由来原料へのこだわりについても取り上げていただいております。ぜひお手に取ってご覧ください。",
    ],
  },
  {
    id: "news-2026-0701",
    title: "定期便サービスのお届けサイクルに「隔月」を追加しました",
    publishedAt: "2026-07-01",
    category: "お知らせ",
    body: [
      "定期便サービスをご利用中のお客様、また今後ご検討中のお客様からのご要望を受け、お届けサイクルの選択肢に「隔月（2ヶ月ごと）」を追加いたしました。",
      "既存の定期便をご利用中のお客様も、マイページの定期便管理ページからサイクルを変更いただけます。ライフスタイルに合わせてご活用ください。",
    ],
  },
  {
    id: "news-2026-0620",
    title: "母の日ギフトキャンペーンのご案内",
    publishedAt: "2026-06-20",
    category: "キャンペーン",
    body: [
      "NOVORAでは、大切な方へのギフトにもおすすめのアイテムを集めたキャンペーンページを公開いたしました。",
      "ラッピングサービスのご案内など、詳細は特集ページをご覧ください。",
    ],
  },
  {
    id: "news-2026-0605",
    title: "配送業者の変更に関するお知らせ",
    publishedAt: "2026-06-05",
    category: "お知らせ",
    body: [
      "2026年6月10日より、一部地域における配送業者を変更いたします。配送業者の変更に伴い、お届け日時の指定方法が一部変更となる場合がございます。",
      "詳細につきましては、ご注文完了後にお送りするメールおよびマイページの購入履歴よりご確認いただけます。",
    ],
  },
  {
    id: "news-2026-0520",
    title: "テレビ番組でNOVORAの取り組みが紹介されました",
    publishedAt: "2026-05-20",
    category: "メディア掲載",
    body: [
      "情報番組「くらしのヒント」にて、国産・自然由来原料にこだわるブランドの一つとしてNOVORAの取り組みをご紹介いただきました。",
      "放送を見てご来店（ご来訪）くださった皆様、ありがとうございました。今後も丁寧なものづくりを続けてまいります。",
    ],
  },
  {
    id: "news-2026-0510",
    title: "公式サイトリニューアルのお知らせ",
    publishedAt: "2026-05-10",
    category: "お知らせ",
    body: [
      "NOVORA公式サイトを本日リニューアルいたしました。商品検索やカテゴリページを見直し、より使いやすいサイトを目指しております。",
      "定期便のお申し込み・管理もマイページから簡単に行えるようになりました。今後ともNOVORAをよろしくお願いいたします。",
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

/** 公開日（ISO日付文字列）を「2026.08.10」形式の表示用文字列に整形する */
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
