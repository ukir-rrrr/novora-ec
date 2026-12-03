"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getProductById, isPriced } from "@/lib/data/products";
import { prefectures } from "@/lib/data/prefectures";
import {
  createOrderCompletionToken,
  getOrderCompletionCookieName,
  getOrderCompletionCookieOptions,
  type OrderCompletionLine,
} from "@/lib/order-completion";
import { calculateShippingFeeForPrefecture } from "@/lib/shipping";
import type { PurchasePlan } from "@/components/SubscriptionToggle";

/**
 * checkoutページのServer Action。
 *
 * 【重要・セキュリティ設計メモ】
 * このプロジェクトは現時点でバックエンドAPI/DBを持たないモックMVPのため、
 * 決済（KOMOJU）の実際のAPI呼び出しは行わず、注文確定処理はすべてモックである。
 * ただし、以下の設計意図はバックエンド実装時にも引き継ぐこと。
 *
 * 1. クライアントから送られてくる値（氏名・住所・カート内容など）は
 *    すべて「信頼できない入力」として扱い、サーバー側で必ず再検証する。
 * 2. 金額は絶対にクライアントから受け取った値を信用しない。
 *    productId と quantity のみを受け取り、価格は商品マスタから再計算する。
 * 3. 購入完了ページへは金額をクエリで渡さず、署名付き httpOnly cookie で
 *    スナップショットを渡し、完了ページで一度だけ消費する。
 * 4. 本来のバックエンドでは KOMOJU 決済成功後に注文をDB保存し、
 *    不透明な one-time token で完了ページを開く。
 */

export interface CheckoutActionState {
  error: string | null;
}

interface CartItemInput {
  productId: string;
  quantity: number;
  plan: PurchasePlan;
}

const POSTAL_CODE_PATTERN = /^\d{3}-?\d{4}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9()\-+ ]{10,}$/;
const PAYMENT_METHODS = new Set(["credit_card", "konbini", "bank_transfer"]);
const MAX_QUANTITY_PER_ITEM = 99;
const MAX_NAME_LENGTH = 100;
const MAX_ADDRESS_LENGTH = 200;
/** cartItems JSON の最大バイト数（DoS対策） */
const MAX_CART_ITEMS_JSON_BYTES = 16 * 1024;
/** カート行の最大件数 */
const MAX_CART_LINE_COUNT = 50;
/** productId の最大文字数 */
const MAX_PRODUCT_ID_LENGTH = 64;

function parseCartItems(raw: FormDataEntryValue | null): CartItemInput[] | null {
  if (typeof raw !== "string" || raw.length === 0) return null;
  if (new TextEncoder().encode(raw).length > MAX_CART_ITEMS_JSON_BYTES) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(parsed)) return null;
  if (parsed.length === 0 || parsed.length > MAX_CART_LINE_COUNT) return null;

  const merged = new Map<string, CartItemInput>();

  for (const entry of parsed) {
    if (!entry || typeof entry !== "object") return null;
    const record = entry as Record<string, unknown>;

    if (
      typeof record.productId !== "string" ||
      record.productId.length === 0 ||
      record.productId.length > MAX_PRODUCT_ID_LENGTH ||
      typeof record.quantity !== "number" ||
      !Number.isInteger(record.quantity) ||
      record.quantity < 1 ||
      record.quantity > MAX_QUANTITY_PER_ITEM ||
      (record.plan !== "once" && record.plan !== "subscription")
    ) {
      return null;
    }

    const key = `${record.productId}:${record.plan}`;
    const existing = merged.get(key);
    if (existing) {
      const nextQuantity = existing.quantity + record.quantity;
      if (nextQuantity > MAX_QUANTITY_PER_ITEM) return null;
      existing.quantity = nextQuantity;
    } else {
      merged.set(key, {
        productId: record.productId,
        quantity: record.quantity,
        plan: record.plan,
      });
    }
  }

  if (merged.size > MAX_CART_LINE_COUNT) return null;
  return [...merged.values()];
}

function generateOrderNumber(): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `NOVORA-${datePart}-${randomPart}`;
}

export async function submitOrder(
  _prevState: CheckoutActionState,
  formData: FormData
): Promise<CheckoutActionState> {
  const name = String(formData.get("name") ?? "").trim();
  const postalCode = String(formData.get("postalCode") ?? "").trim();
  const prefecture = String(formData.get("prefecture") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const paymentMethod = String(formData.get("paymentMethod") ?? "").trim();

  if (!name || !postalCode || !prefecture || !address || !phone || !email) {
    return { error: "すべての必須項目を入力してください。" };
  }
  if (name.length > MAX_NAME_LENGTH) {
    return { error: `氏名は${MAX_NAME_LENGTH}文字以内で入力してください。` };
  }
  if (!POSTAL_CODE_PATTERN.test(postalCode)) {
    return { error: "郵便番号の形式が正しくありません（例：123-4567）。" };
  }
  if (!prefectures.includes(prefecture)) {
    return { error: "都道府県の指定が正しくありません。" };
  }
  if (address.length > MAX_ADDRESS_LENGTH) {
    return { error: `住所は${MAX_ADDRESS_LENGTH}文字以内で入力してください。` };
  }
  if (!PHONE_PATTERN.test(phone)) {
    return { error: "電話番号の形式が正しくありません。" };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { error: "メールアドレスの形式が正しくありません。" };
  }
  if (!PAYMENT_METHODS.has(paymentMethod)) {
    return { error: "お支払い方法を選択してください。" };
  }

  const cartItems = parseCartItems(formData.get("cartItems"));
  if (!cartItems || cartItems.length === 0) {
    return {
      error: "カートに商品がありません。カートページからやり直してください。",
    };
  }

  let subtotal = 0;
  const completionLines: OrderCompletionLine[] = [];

  for (const item of cartItems) {
    const product = getProductById(item.productId);
    if (!product || !isPriced(product)) {
      return {
        error: "カート内に購入できない商品が含まれています。カートページからやり直してください。",
      };
    }
    subtotal += product.price * item.quantity;
    completionLines.push({
      productId: product.id,
      quantity: item.quantity,
      plan: item.plan,
      unitPrice: product.price,
      productName: product.name,
      imageUrl: product.imageUrl,
    });
  }

  const shippingFee = calculateShippingFeeForPrefecture(subtotal, prefecture);
  const total = subtotal + shippingFee;

  // ------------------------------------------------------------------
  // 本来はここでKOMOJU APIを呼び出して決済し、注文をDB保存する。
  // 現段階ではモックの注文番号発行と、完了ページ用の署名付きcookieのみ。
  // ------------------------------------------------------------------
  const orderNumber = generateOrderNumber();
  const token = createOrderCompletionToken({
    orderNumber,
    subtotal,
    shippingFee,
    total,
    items: completionLines,
  });

  const cookieStore = await cookies();
  cookieStore.set(
    getOrderCompletionCookieName(),
    token,
    getOrderCompletionCookieOptions()
  );

  redirect("/checkout/complete");
}
