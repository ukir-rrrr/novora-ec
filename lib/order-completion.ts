import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { PurchasePlan } from "@/components/SubscriptionToggle";

/**
 * 購入完了ページ用の注文スナップショット。
 * MVPではDBを持たないため、httpOnly cookie に署名付きで一時保存し、
 * 完了ページ表示時に一度だけ読み取って破棄する（クエリ改ざん対策）。
 *
 * 本番では注文テーブル＋不透明な one-time token に置き換えること。
 */

export interface OrderCompletionLine {
  productId: string;
  quantity: number;
  plan: PurchasePlan;
  /** サーバー側マスタから確定した単価（税込） */
  unitPrice: number;
  productName: string;
  imageUrl: string;
}

export interface OrderCompletionSnapshot {
  orderNumber: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: OrderCompletionLine[];
  /** 有効期限（epoch ms） */
  exp: number;
  /** ワンタイム消費用ノンス */
  nonce: string;
}

const COOKIE_NAME = "novora_order_completion";
const TTL_MS = 15 * 60 * 1000;

function getSigningSecret(): string {
  const secret = process.env.ORDER_COMPLETION_SECRET;
  if (secret && secret.length >= 16) return secret;
  // 開発用フォールバック。本番では必ず ORDER_COMPLETION_SECRET を設定すること。
  return "novora-dev-order-completion-secret";
}

function sign(payloadBase64url: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(payloadBase64url)
    .digest("base64url");
}

export function getOrderCompletionCookieName(): string {
  return COOKIE_NAME;
}

/** 署名付きトークン文字列を生成（cookie value 用） */
export function createOrderCompletionToken(
  input: Omit<OrderCompletionSnapshot, "exp" | "nonce">
): string {
  const snapshot: OrderCompletionSnapshot = {
    ...input,
    exp: Date.now() + TTL_MS,
    nonce: randomBytes(16).toString("hex"),
  };
  const payload = Buffer.from(JSON.stringify(snapshot), "utf8").toString("base64url");
  return `${payload}.${sign(payload)}`;
}

/** 署名・期限を検証してスナップショットを返す。不正なら null */
export function verifyOrderCompletionToken(
  token: string | undefined | null
): OrderCompletionSnapshot | null {
  if (!token) return null;
  const separator = token.lastIndexOf(".");
  if (separator <= 0) return null;

  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as OrderCompletionSnapshot;

    if (
      !parsed ||
      typeof parsed.orderNumber !== "string" ||
      typeof parsed.subtotal !== "number" ||
      typeof parsed.shippingFee !== "number" ||
      typeof parsed.total !== "number" ||
      typeof parsed.exp !== "number" ||
      typeof parsed.nonce !== "string" ||
      !Array.isArray(parsed.items) ||
      !Number.isFinite(parsed.subtotal) ||
      !Number.isFinite(parsed.shippingFee) ||
      !Number.isFinite(parsed.total) ||
      parsed.subtotal < 0 ||
      parsed.shippingFee < 0 ||
      parsed.total < 0
    ) {
      return null;
    }

    if (Date.now() > parsed.exp) return null;

    for (const item of parsed.items) {
      if (
        !item ||
        typeof item.productId !== "string" ||
        typeof item.quantity !== "number" ||
        typeof item.unitPrice !== "number" ||
        typeof item.productName !== "string" ||
        typeof item.imageUrl !== "string" ||
        (item.plan !== "once" && item.plan !== "subscription") ||
        item.quantity < 1 ||
        item.unitPrice < 0
      ) {
        return null;
      }
    }

    return parsed;
  } catch {
    return null;
  }
}

export function getOrderCompletionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/checkout/complete",
    maxAge: Math.floor(TTL_MS / 1000),
  };
}
