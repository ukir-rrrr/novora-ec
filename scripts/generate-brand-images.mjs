/**
 * ブランド画像の生成スクリプト。
 * 仕入先の商品写真（白背景）を、グレージュの壁・白いアーチ・白い台座の背景に合成して
 * TOPヒーロー・カテゴリバナー・About・定期便の画像と、透過ロゴを書き出す。
 *
 * 合成の考え方：
 * - 白いボトルやキャップは写真の白背景と区別できないため、透明に切り抜かない。
 *   写真をそのまま乗算合成し、白い商品の後ろは必ず白（白いアーチの内側・白い台座の天面）にする。
 *   こうすると白背景だけが消え、白いパーツは白のまま残る。
 * - 色の濃い商品（琥珀瓶・黒い機器など）はアーチの外の壁の上に置いてもよい。
 * - 元写真は640px前後なので、引き伸ばしすぎないよう等倍付近の大きさで配置する（MAX_UPSCALE）。
 *
 * 実行: node scripts/generate-brand-images.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PRODUCT_DIR = path.join(ROOT, "public/images/products/joyplan");
const COMMON_DIR = path.join(ROOT, "public/images/common");
const IMAGE_DIR = path.join(ROOT, "public/images");

const INK = "#243039";

/* ------------------------------------------------------------------ */
/* ロゴ                                                                */
/* ------------------------------------------------------------------ */

/** ワードマークのパス。components/Logo.tsx と同じ形を保つこと。 */
export const LOGO_VIEWBOX = "-2 3 224 34";
export const LOGO_PATHS = [
  "M1 34V6l21 28V6",
  "M65.4 20a14.4 14.4 0 1 1-28.8 0a14.4 14.4 0 1 1 28.8 0",
  "M79 6l12 28.4L103 6",
  "M146.4 20a14.4 14.4 0 1 1-28.8 0a14.4 14.4 0 1 1 28.8 0",
  "M161 34V6h9.5a8 8 0 0 1 0 16H161M169.5 22L181 34",
  "M194 34L206 5.6 218 34M197.8 25h16.4",
];

function logoSvg(color) {
  const paths = LOGO_PATHS.map((d) => `<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}" width="224" height="34" fill="none" stroke="${color}" stroke-width="2" stroke-miterlimit="12">${paths}</svg>`;
}

async function writeLogos() {
  await writeFile(path.join(IMAGE_DIR, "logo.svg"), logoSvg(INK));
  // 480x120枠（2x）に収まる高解像度の透過PNG
  for (const [file, color] of [
    ["logo.png", INK],
    ["logo-white.png", "#FFFFFF"],
  ]) {
    await sharp(Buffer.from(logoSvg(color)), { density: 72 * 8 })
      .resize({ width: 960 })
      .png()
      .toFile(path.join(IMAGE_DIR, file));
  }
}

/* ------------------------------------------------------------------ */
/* 背景                                                                */
/* ------------------------------------------------------------------ */

const PALETTE = {
  wallFrom: "#F3F0EB",
  wallTo: "#E6E0D7",
  arch: "#FFFFFF",
  plinthTop: "#FFFFFF",
  plinthSideFrom: "#EFEBE5",
  plinthSideTo: "#DCD5CA",
};

function arch({ cx, top, width, bottom }) {
  const r = width / 2;
  const x = cx - r;
  return `<path d="M${x} ${bottom}V${top + r}A${r} ${r} 0 0 1 ${x + width} ${top + r}V${bottom}Z" fill="${PALETTE.arch}"/>`;
}

/** 円柱の台座。天面は白で、奥側の縁は線を引かない（白いアーチと地続きに見せる）。 */
function plinth({ cx, top, width, bottom, id }) {
  const rx = width / 2;
  const ry = Math.round(width * 0.07);
  return `
    <defs>
      <linearGradient id="side-${id}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${PALETTE.plinthSideFrom}"/>
        <stop offset="0.6" stop-color="#E8E3DB"/>
        <stop offset="1" stop-color="${PALETTE.plinthSideTo}"/>
      </linearGradient>
    </defs>
    <rect x="${cx - rx}" y="${top}" width="${width}" height="${bottom - top}" fill="url(#side-${id})"/>
    <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${PALETTE.plinthTop}"/>`;
}

function backdrop({ width, height, shapes }) {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${PALETTE.wallFrom}"/>
          <stop offset="1" stop-color="${PALETTE.wallTo}"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#wall)"/>
      ${shapes.join("\n")}
    </svg>`);
}

/* ------------------------------------------------------------------ */
/* 商品                                                                */
/* ------------------------------------------------------------------ */

/** 元写真から何倍まで拡大してよいか。これを超える指定は警告して上限で止める。 */
const MAX_UPSCALE = 1.25;
/** 背景とみなす白の下限（これ以上明るく彩度の低い画素は純白に寄せる） */
const WHITE_FLOOR = 246;
/** 商品の範囲を測るときの「白ではない」しきい値 */
const OBJECT_CEILING = 242;

/**
 * 商品写真を読み込み、商品の範囲で切り詰めて指定の高さにそろえる。背景の白は残したまま返す。
 * crop は [left, top, right, bottom] の比率。「Since 20xx」等の書き込みを避けるのに使う。
 */
async function loadProduct({ id, file = "01.png", crop, height }) {
  const source = path.join(PRODUCT_DIR, String(id), file);
  const meta = await sharp(source).metadata();
  let image = sharp(source).flatten({ background: "#FFFFFF" });
  if (crop) {
    const [l, t, r, b] = crop;
    image = image.extract({
      left: Math.round(meta.width * l),
      top: Math.round(meta.height * t),
      width: Math.round(meta.width * (r - l)),
      height: Math.round(meta.height * (b - t)),
    });
  }
  const { data, info } = await image.removeAlpha().raw().toBuffer({ resolveWithObject: true });

  // 背景のわずかな灰色や圧縮ノイズを純白にし、乗算したときに四角い跡が出ないようにする
  let left = info.width;
  let right = 0;
  let top = info.height;
  let bottom = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 3;
      const min = Math.min(data[i], data[i + 1], data[i + 2]);
      const max = Math.max(data[i], data[i + 1], data[i + 2]);
      if (min >= WHITE_FLOOR && max - min <= 10) {
        data[i] = 255;
        data[i + 1] = 255;
        data[i + 2] = 255;
      }
      if (min < OBJECT_CEILING) {
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
  }

  const nativeHeight = bottom - top + 1;
  let targetHeight = height;
  if (height > nativeHeight * MAX_UPSCALE) {
    targetHeight = Math.floor(nativeHeight * MAX_UPSCALE);
    console.warn(`  ! ${id}: 高さ${height}は元写真(${nativeHeight}px)の拡大しすぎのため${targetHeight}に抑えました`);
  }

  const buffer = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
    .extract({ left, top, width: right - left + 1, height: nativeHeight })
    .resize({ height: targetHeight, kernel: "lanczos3" })
    .png()
    .toBuffer();
  const { width } = await sharp(buffer).metadata();
  return { buffer, width, height: targetHeight };
}

/** 接地影。商品の幅に合わせた楕円をぼかす。 */
async function contactShadow(width, opacity) {
  const w = Math.round(width * 1.3);
  const h = Math.max(24, Math.round(width * 0.18));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.4}" ry="${h * 0.26}" fill="#5E5346" fill-opacity="${opacity}"/>
  </svg>`;
  const buffer = await sharp(Buffer.from(svg)).blur(Math.max(4, h * 0.2)).png().toBuffer();
  return { buffer, width: w, height: h };
}

/**
 * items: { id, file?, crop?, height, x（中心）, baseline（接地するy座標）, shadow? }
 * 白い商品は必ず白いアーチ／白い台座の天面の上に置くこと。
 */
async function renderScene({ out, width, height, shapes, items }) {
  const base = await sharp(backdrop({ width, height, shapes })).png().toBuffer();
  const layers = [];
  for (const item of items) {
    const product = await loadProduct(item);
    const shadow = await contactShadow(product.width, item.shadow ?? 0.3);
    layers.push({
      input: shadow.buffer,
      left: Math.round(item.x - shadow.width / 2),
      top: Math.round(item.baseline - shadow.height / 2),
      blend: "multiply",
    });
    layers.push({
      input: product.buffer,
      left: Math.round(item.x - product.width / 2),
      top: Math.round(item.baseline - product.height),
      blend: "multiply",
    });
  }
  await sharp(base)
    .composite(layers)
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(COMMON_DIR, out));
  console.log(`wrote ${out}`);
}

/* ------------------------------------------------------------------ */
/* シーン定義                                                          */
/* ------------------------------------------------------------------ */

// 2400x1350（16:9）。左4割はテキストを重ねるため空けておく
const HERO = { width: 2400, height: 1350 };

// 商品写真の右下にある「Since 20xx」表記を避ける切り抜き
const AVOID_SINCE = [0.05, 0, 0.76, 1];

const scenes = [
  {
    out: "hero_01V3.jpg",
    ...HERO,
    shapes: [
      arch({ cx: 1680, top: 110, width: 940, bottom: 1350 }),
      plinth({ cx: 1650, top: 1040, width: 860, bottom: 1350, id: "a" }),
      plinth({ cx: 2170, top: 1150, width: 360, bottom: 1350, id: "b" }),
    ],
    items: [
      { id: 46, height: 225, x: 1360, baseline: 1062 },
      { id: 41, height: 570, x: 1540, baseline: 1052 },
      { id: 44, height: 500, x: 1730, baseline: 1056 },
      { id: 42, height: 195, x: 1910, baseline: 1068 },
      { id: 36, height: 300, x: 2170, baseline: 1162 },
    ],
  },
  {
    out: "hero_02V3.jpg",
    ...HERO,
    shapes: [
      arch({ cx: 1700, top: 100, width: 1000, bottom: 1350 }),
      plinth({ cx: 1720, top: 1150, width: 1120, bottom: 1350, id: "a" }),
    ],
    items: [
      { id: 92, height: 700, x: 1470, baseline: 1172, shadow: 0.26 },
      { id: 90, height: 560, x: 1880, baseline: 1172, shadow: 0.26 },
      { id: 87, height: 170, x: 2170, baseline: 1182, shadow: 0.3 },
    ],
  },
  {
    out: "hero_03V3.jpg",
    ...HERO,
    shapes: [
      arch({ cx: 1700, top: 110, width: 1020, bottom: 1350 }),
      plinth({ cx: 1490, top: 1050, width: 640, bottom: 1350, id: "a" }),
      plinth({ cx: 1975, top: 1150, width: 440, bottom: 1350, id: "b" }),
    ],
    items: [
      { id: 106, crop: AVOID_SINCE, height: 500, x: 1370, baseline: 1068 },
      { id: 3, crop: AVOID_SINCE, height: 580, x: 1590, baseline: 1070 },
      { id: 4, file: "01.jpg", crop: AVOID_SINCE, height: 430, x: 1900, baseline: 1166 },
      { id: 50, height: 330, x: 2060, baseline: 1168 },
    ],
  },
  // カテゴリバナー（4:5）。下部は文字を置けるよう台座の側面だけにする
  {
    out: "category_skincareV3.jpg",
    width: 800,
    height: 1000,
    shapes: [
      arch({ cx: 400, top: 90, width: 580, bottom: 1000 }),
      plinth({ cx: 400, top: 700, width: 640, bottom: 1000, id: "a" }),
    ],
    items: [
      { id: 46, height: 150, x: 205, baseline: 718 },
      { id: 41, height: 450, x: 340, baseline: 708 },
      { id: 44, height: 380, x: 480, baseline: 712 },
      { id: 42, height: 130, x: 600, baseline: 722 },
    ],
  },
  {
    out: "category_makeupV3.jpg",
    width: 800,
    height: 1000,
    shapes: [
      arch({ cx: 400, top: 90, width: 580, bottom: 1000 }),
      plinth({ cx: 400, top: 700, width: 640, bottom: 1000, id: "a" }),
    ],
    items: [
      { id: 34, height: 380, x: 240, baseline: 712 },
      { id: 33, height: 350, x: 355, baseline: 716 },
      { id: 130, file: "01.jpg", height: 360, x: 470, baseline: 712 },
      { id: 73, height: 290, x: 565, baseline: 718 },
    ],
  },
  {
    out: "category_hairbodyV3.jpg",
    width: 800,
    height: 1000,
    shapes: [
      arch({ cx: 400, top: 90, width: 580, bottom: 1000 }),
      plinth({ cx: 400, top: 700, width: 640, bottom: 1000, id: "a" }),
    ],
    items: [
      { id: 106, crop: AVOID_SINCE, height: 400, x: 245, baseline: 712 },
      { id: 3, crop: AVOID_SINCE, height: 460, x: 395, baseline: 716 },
      { id: 4, file: "01.jpg", crop: AVOID_SINCE, height: 330, x: 548, baseline: 720 },
    ],
  },
  {
    out: "category_deviceV3.jpg",
    width: 800,
    height: 1000,
    shapes: [
      arch({ cx: 400, top: 90, width: 600, bottom: 1000 }),
      plinth({ cx: 400, top: 740, width: 680, bottom: 1000, id: "a" }),
    ],
    items: [
      { id: 92, height: 480, x: 290, baseline: 764, shadow: 0.26 },
      { id: 90, height: 370, x: 540, baseline: 766, shadow: 0.26 },
    ],
  },
  {
    out: "aboutV3.jpg",
    width: 1200,
    height: 800,
    shapes: [
      arch({ cx: 590, top: 50, width: 720, bottom: 800 }),
      plinth({ cx: 470, top: 610, width: 460, bottom: 800, id: "a" }),
      plinth({ cx: 820, top: 650, width: 320, bottom: 800, id: "b" }),
    ],
    items: [
      { id: 57, height: 400, x: 365, baseline: 624 },
      { id: 62, height: 270, x: 500, baseline: 630 },
      { id: 36, height: 190, x: 600, baseline: 634 },
      { id: 90, height: 330, x: 830, baseline: 666, shadow: 0.26 },
    ],
  },
  {
    out: "subscriptionV3.jpg",
    width: 1200,
    height: 800,
    shapes: [
      arch({ cx: 600, top: 50, width: 760, bottom: 800 }),
      plinth({ cx: 600, top: 620, width: 820, bottom: 800, id: "a" }),
    ],
    items: [
      { id: 106, crop: AVOID_SINCE, height: 340, x: 325, baseline: 636 },
      { id: 3, crop: AVOID_SINCE, height: 400, x: 455, baseline: 640 },
      { id: 41, height: 390, x: 600, baseline: 632 },
      { id: 44, height: 320, x: 725, baseline: 636 },
      { id: 46, height: 140, x: 860, baseline: 646 },
    ],
  },
];

await mkdir(COMMON_DIR, { recursive: true });
await writeLogos();
console.log("wrote logo.svg / logo.png / logo-white.png");
for (const scene of scenes) {
  await renderScene(scene);
}
