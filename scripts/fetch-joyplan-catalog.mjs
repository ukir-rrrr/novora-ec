/**
 * ジョイプラン（https://www.joy-plan.com/list.php）の公開商品情報を取得し、
 * lib/data/joyplan-catalog.json と public/images/products/joyplan/ を更新する。
 *
 * 卸の販売価格は会員ログイン後のみ公開のため、ここでは希望小売価格だけを保存する。
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_JSON = path.join(ROOT, "lib/data/joyplan-catalog.json");
const IMAGE_DIR = path.join(ROOT, "public/images/products/joyplan");
const ORIGIN = "https://www.joy-plan.com";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const CATEGORY_PAGES = [
  { id: 2, slug: "skincare" },
  { id: 7, slug: "skincare" },
  { id: 3, slug: "hairbody" },
  { id: 8, slug: "hairbody" },
  { id: 6, slug: null },
  { id: 10, slug: null },
  { id: 5, slug: "skincare" },
  { id: 12, slug: "hairbody" },
  { id: 11, slug: "skincare" },
  { id: 14, slug: null },
];

const DAKUTEN = {
  カ: "ガ",
  キ: "ギ",
  ク: "グ",
  ケ: "ゲ",
  コ: "ゴ",
  サ: "ザ",
  シ: "ジ",
  ス: "ズ",
  セ: "ゼ",
  ソ: "ゾ",
  タ: "ダ",
  チ: "ヂ",
  ツ: "ヅ",
  テ: "デ",
  ト: "ド",
  ハ: "バ",
  ヒ: "ビ",
  フ: "ブ",
  ヘ: "ベ",
  ホ: "ボ",
  ウ: "ヴ",
};
const HANDAKU = { ハ: "パ", ヒ: "ピ", フ: "プ", ヘ: "ペ", ホ: "ポ" };
const KANA = {
  ｦ: "ヲ",
  ｧ: "ァ",
  ｨ: "ィ",
  ｩ: "ゥ",
  ｪ: "ェ",
  ｫ: "ォ",
  ｬ: "ャ",
  ｭ: "ュ",
  ｮ: "ョ",
  ｯ: "ッ",
  ｰ: "ー",
  ｱ: "ア",
  ｲ: "イ",
  ｳ: "ウ",
  ｴ: "エ",
  ｵ: "オ",
  ｶ: "カ",
  ｷ: "キ",
  ｸ: "ク",
  ｹ: "ケ",
  ｺ: "コ",
  ｻ: "サ",
  ｼ: "シ",
  ｽ: "ス",
  ｾ: "セ",
  ｿ: "ソ",
  ﾀ: "タ",
  ﾁ: "チ",
  ﾂ: "ツ",
  ﾃ: "テ",
  ﾄ: "ト",
  ﾅ: "ナ",
  ﾆ: "ニ",
  ﾇ: "ヌ",
  ﾈ: "ネ",
  ﾉ: "ノ",
  ﾊ: "ハ",
  ﾋ: "ヒ",
  ﾌ: "フ",
  ﾍ: "ヘ",
  ﾎ: "ホ",
  ﾏ: "マ",
  ﾐ: "ミ",
  ﾑ: "ム",
  ﾒ: "メ",
  ﾓ: "モ",
  ﾔ: "ヤ",
  ﾕ: "ユ",
  ﾖ: "ヨ",
  ﾗ: "ラ",
  ﾘ: "リ",
  ﾙ: "ル",
  ﾚ: "レ",
  ﾛ: "ロ",
  ﾜ: "ワ",
  ﾝ: "ン",
};

function toZenkakuKana(value) {
  let out = "";
  for (let i = 0; i < value.length; i += 1) {
    const current = KANA[value[i]] ?? value[i];
    const mark = value[i + 1];
    if (mark === "ﾞ" && DAKUTEN[current]) {
      out += DAKUTEN[current];
      i += 1;
      continue;
    }
    if (mark === "ﾟ" && HANDAKU[current]) {
      out += HANDAKU[current];
      i += 1;
      continue;
    }
    out += current;
  }
  return out;
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function toText(html) {
  if (!html) return "";
  return toZenkakuKana(
    decodeEntities(
      html
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/\u00a0/g, " "),
    ),
  )
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function parseYen(value) {
  const match = value.replace(/,/g, "").match(/(\d+)/);
  return match ? Number(match[1]) : null;
}

async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchHtml(url) {
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    const response = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html",
      },
    });
    if (response.status === 429 || response.status >= 500) {
      await sleep(1500 * attempt);
      continue;
    }
    if (!response.ok) {
      throw new Error(`${response.status} ${url}`);
    }
    await sleep(350);
    return response.text();
  }
  throw new Error(`429 ${url}`);
}

function listSection(html) {
  const match = html.match(/<section class="__list[\s\S]*?<\/section>/);
  return match?.[0] ?? "";
}

function parseListIds(html) {
  const section = listSection(html);
  return [...section.matchAll(/product\.php\?id=(\d+)/g)].map((match) => Number(match[1]));
}

async function fetchAllPages(buildUrl) {
  const ids = [];
  for (let page = 1; page <= 20; page += 1) {
    const html = await fetchHtml(buildUrl(page));
    const pageIds = [...new Set(parseListIds(html))];
    if (pageIds.length === 0) break;
    ids.push(...pageIds);
    if (!html.includes(`pageID=${page + 1}`)) break;
  }
  return [...new Set(ids)];
}

function parseDetail(html, sourceId) {
  const information = html.match(/<section class="__information">[\s\S]*?<\/section>/)?.[0] ?? "";
  const name = toText(information.match(/<h1 class="__title">([\s\S]*?)<\/h1>/)?.[1] ?? "");
  const catchphrase = toText(information.match(/<p class="__catch">([\s\S]*?)<\/p>/)?.[1] ?? "");
  const features = [
    ...new Set(
      [...information.matchAll(/<span class="features_list">([\s\S]*?)<\/span>/g)]
        .map((match) => toText(match[1]))
        .filter(Boolean),
    ),
  ];
  const status = information.match(/<div class="__status">[\s\S]*?<\/ul>/)?.[0] ?? "";
  const labels = [
    ...new Set(
      [...status.matchAll(/<span>([^<]*)<\/span>/g)].map((match) => toText(match[1])).filter(Boolean),
    ),
  ];
  const specHtml = information.match(/<div class="__spec">[\s\S]*?<\/table>/)?.[0] ?? "";
  const specs = [...specHtml.matchAll(/<th>([\s\S]*?)<\/th>\s*<td>([\s\S]*?)<\/td>/g)]
    .map((match) => ({ label: toText(match[1]), value: toText(match[2]) }))
    .filter((spec) => spec.label && spec.value && spec.label !== "備考");
  const photo = information.slice(
    information.indexOf("__photo"),
    information.indexOf("__secondary"),
  );
  const images = [
    ...new Set(
      [...photo.matchAll(/https:\/\/files\.bcart\.jp\/joyplan\/uploads\/[^"'\s]+/g)].map((match) =>
        match[0],
      ),
    ),
  ];

  const variants = [...html.matchAll(/<tr class="__item[\s\S]*?<\/tr>/g)].map((match) => {
    const row = match[0];
    return {
      name: toText(row.match(/<h2 class="__name">([\s\S]*?)<\/h2>/)?.[1] ?? ""),
      sku: toText(row.match(/<dl class="__no">[\s\S]*?<dd>([\s\S]*?)<\/dd>/)?.[1] ?? ""),
      jan: toText(row.match(/<dl class="__jan">[\s\S]*?<dd>([\s\S]*?)<\/dd>/)?.[1] ?? ""),
      priceLabel: toText(row.match(/<dl class="__jodai">[\s\S]*?<dt>([\s\S]*?)<\/dt>/)?.[1] ?? ""),
      price: parseYen(toText(row.match(/<dl class="__jodai">[\s\S]*?<dd>([\s\S]*?)<\/dd>/)?.[1] ?? "")),
    };
  });
  const priced = variants.find((variant) => variant.price != null);
  const sku =
    specs.find((spec) => spec.label === "商品管理番号")?.value ||
    variants.find((variant) => variant.sku)?.sku ||
    "";
  const howTo = specs.find((spec) => /使い方|使用方法/.test(spec.label));

  return {
    sourceId,
    sourceUrl: `${ORIGIN}/product.php?id=${sourceId}`,
    sku,
    name,
    catchphrase,
    features,
    labels,
    specs: specs.filter((spec) => spec !== howTo),
    howToUse: howTo?.value ?? "",
    images,
    variants: variants.filter((variant) => variant.name || variant.sku || variant.jan || variant.price != null),
    price: priced?.price ?? null,
    priceLabel: priced?.priceLabel || null,
    jan: variants.find((variant) => variant.jan)?.jan || "",
    recommended: /__label--recommend|__item--recommend/.test(status),
    isNew: /__label--new|__item--new/.test(status),
  };
}

function guessCategory(name) {
  if (/サプリ|プラセンタ|酵素|麹|こうじ|水素/.test(name)) return null;
  if (/シャンプー|ヘア|トリートメント|頭皮/.test(name)) return "hairbody";
  if (/アロマ|フレグランス|香水/.test(name) && !/シャンプー/.test(name)) return "aroma";
  return "skincare";
}

async function downloadImage(url, sourceId, index) {
  const response = await fetch(url, { headers: { "User-Agent": UA } });
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  const ext = path.extname(new URL(url).pathname).toLowerCase() || ".jpg";
  const filename = `${String(index + 1).padStart(2, "0")}${ext}`;
  const dir = path.join(IMAGE_DIR, String(sourceId));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), bytes);
  return { publicPath: `/images/products/joyplan/${sourceId}/${filename}`, bytes: bytes.length };
}

async function mapPool(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: limit }, () => run()));
  return results;
}

const categoryMembers = new Map();
for (const category of CATEGORY_PAGES) {
  const ids = await fetchAllPages(
    (page) => `${ORIGIN}/list.php?c_id=${category.id}${page > 1 ? `&pageID=${page}` : ""}`,
  );
  for (const id of ids) {
    const current = categoryMembers.get(id) ?? [];
    current.push(category);
    categoryMembers.set(id, current);
  }
  console.log(`category ${category.id}: ${ids.length}`);
}

const listedIds = await fetchAllPages(
  (page) => `${ORIGIN}/list.php${page > 1 ? `?pageID=${page}` : ""}`,
);
const salesIds = await fetchAllPages(
  (page) => `${ORIGIN}/list.php?sort=sales-DESC${page > 1 ? `&pageID=${page}` : ""}`,
);
const arrivalIds = await fetchAllPages(
  (page) => `${ORIGIN}/list.php?sort=date-DESC${page > 1 ? `&pageID=${page}` : ""}`,
);
console.log(`listed ${listedIds.length} / sales ${salesIds.length} / arrival ${arrivalIds.length}`);

const details = await mapPool(listedIds, 2, async (sourceId) => {
  const html = await fetchHtml(`${ORIGIN}/product.php?id=${sourceId}`);
  return parseDetail(html, sourceId);
});

let imageBytes = 0;
const products = [];
for (const detail of details) {
  const membership = categoryMembers.get(detail.sourceId) ?? [];
  const assigned = membership.find((category) => category.slug);
  const category = assigned?.slug ?? guessCategory(detail.name);
  if (!category) {
    console.log("skip", detail.sourceId, detail.name);
    continue;
  }
  const localImages = [];
  for (const [index, url] of detail.images.entries()) {
    try {
      const saved = await downloadImage(url, detail.sourceId, index);
      localImages.push(saved.publicPath);
      imageBytes += saved.bytes;
    } catch (error) {
      console.warn("image failed", detail.sourceId, url, error.message);
    }
  }

  products.push({
    id: `jp-${detail.sourceId}`,
    sourceId: detail.sourceId,
    sourceUrl: detail.sourceUrl,
    sku: detail.sku,
    name: detail.name,
    category,
    categoryFallback: assigned ? null : "guessed",
    price: detail.price,
    priceLabel: detail.priceLabel,
    imageUrl: localImages[0] ?? "",
    images: localImages,
    description: detail.catchphrase || detail.features.join("、"),
    features: detail.features,
    howToUse: detail.howToUse,
    specs: detail.specs,
    labels: detail.labels,
    jan: detail.jan,
    variants: detail.variants,
    recommended: detail.recommended,
    isNew: detail.isNew,
    salesRank: salesIds.indexOf(detail.sourceId) + 1 || 9999,
    arrivalRank: arrivalIds.indexOf(detail.sourceId) === -1 ? 9999 : arrivalIds.indexOf(detail.sourceId),
    reviewCount: 0,
    rating: 0,
    releasedAt: "",
  });
  console.log(
    `${detail.sourceId} ${detail.name} ${category}${assigned ? "" : " (guessed)"} ${detail.price ?? "-"} ${localImages.length}img`,
  );
}

products.sort((a, b) => a.salesRank - b.salesRank);
await mkdir(path.dirname(OUT_JSON), { recursive: true });
await writeFile(
  OUT_JSON,
  `${JSON.stringify(
    {
      source: `${ORIGIN}/list.php`,
      fetchedAt: new Date().toISOString(),
      note: "卸売価格は会員限定のため未取得。price は公開されている希望小売価格。",
      products,
    },
    null,
    2,
  )}\n`,
);

const byCategory = Object.groupBy(products, (product) => product.category);
console.log(
  JSON.stringify(
    {
      count: products.length,
      priced: products.filter((product) => product.price != null).length,
      images: products.reduce((sum, product) => sum + product.images.length, 0),
      imageBytes,
      categories: Object.fromEntries(
        Object.entries(byCategory).map(([slug, items]) => [slug, items.length]),
      ),
      guessed: products.filter((product) => product.categoryFallback).map((product) => product.name),
      recommended: products.filter((product) => product.recommended).map((product) => product.id),
    },
    null,
    2,
  ),
);
