/**
 * About / Concept ページ用のモックコンテンツ。
 * 参考サイトにある「国産へのこだわり」「オーガニックという選択」「発酵成分」等の
 * 複数ページはMVPでは本ページ内の複数セクションに集約する。
 *
 * 注意：具体的な産地名・成分名・エビデンス等の事実は創作しない。
 * また化粧品等の広告表現として、効能・効果を保証するような断定的な医薬的表現
 * （治る／効く等）は使用せず、一般的でやわらかい訴求表現に留めること（薬機法配慮）。
 */

import { getProductById, type Product } from "./products";

export interface AboutStorySection {
  id: string;
  label: string;
  title: string;
  body: string[];
}

/** コンセプト訴求文（キャッチコピーを軸としたブランドステートメント） */
export const brandStatement = {
  catchphrase: "自然の力で\nわたしをアップデートする",
  lead: "派手さより、続けやすさと誠実さを。",
  body: "NOVORAは、自然の力を借りて、日々の自分を少しずつアップデートしていくためのブランドです。特別な日のためではなく、なんでもない毎日の中でそっと寄り添えるように。シンプルな習慣の積み重ねが、いつかの自分をつくっていくと考えています。",
};

/** 「国産へのこだわり」「オーガニックという選択」「発酵成分」を集約したストーリーセクション */
export const aboutStorySections: AboutStorySection[] = [
  {
    id: "domestic",
    label: "Story 01",
    title: "国産へのこだわり",
    body: [
      "NOVORAでは、国産・自然由来の原料を軸としたものづくりを大切にしています。原料の選定から製品づくりまで、できるだけ丁寧なプロセスを積み重ねることを心がけています。",
      "遠くの誰かではなく、使ってくださる一人ひとりの毎日にちゃんと寄り添えるように。品質と向き合う姿勢そのものが、NOVORAらしさだと考えています。",
    ],
  },
  {
    id: "organic",
    label: "Story 02",
    title: "オーガニックという選択",
    body: [
      "オーガニック・自然派という選択は、環境にも、自分自身にも、少しやさしくいたいという想いから生まれています。NOVORAは、できるだけ自然に近いかたちで原料と向き合うことを大切にしたいと考えているブランドです。",
      "「絶対的な正解」を押しつけるのではなく、「今日はこれを選んでみる」という小さな選択の積み重ねを、心地よく続けられるものにしていきたいと考えています。",
    ],
  },
  {
    id: "fermentation",
    label: "Story 03",
    title: "発酵成分",
    body: [
      "発酵という工程は、古くからさまざまな暮らしの知恵として親しまれてきた製法のひとつです。NOVORAでは、そうした発酵由来の成分にも注目し、製品づくりの選択肢のひとつとして取り入れています。",
      "発酵成分の働きには製品ごとに個人差があります。特定の効能を保証するものではなく、日々のケアの一つの選択肢として、心地よく取り入れていただければと考えています。",
    ],
  },
];

/** ブランドコンセプトページで紹介するピックアップ商品のID一覧（各カテゴリから1点ずつ） */
const aboutPickupProductIds = ["skincare-04", "innercare-02", "hairbody-01", "aroma-01"];

/** 商品詳細ページへの誘導用ピックアップ商品を返す */
export function getAboutPickupProducts(): Product[] {
  return aboutPickupProductIds
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));
}
