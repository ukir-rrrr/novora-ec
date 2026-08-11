"use server";

import { cookies } from "next/headers";
import {
  getOrderCompletionCookieName,
  verifyOrderCompletionToken,
  type OrderCompletionSnapshot,
} from "@/lib/order-completion";

/**
 * 購入完了スナップショットを一度だけ取り出す。
 * 署名検証後に httpOnly cookie を削除し、再利用を防ぐ。
 */
export async function consumeOrderCompletion(): Promise<OrderCompletionSnapshot | null> {
  const cookieStore = await cookies();
  const cookieName = getOrderCompletionCookieName();
  const token = cookieStore.get(cookieName)?.value;
  const summary = verifyOrderCompletionToken(token);

  cookieStore.delete({
    name: cookieName,
    path: "/checkout/complete",
  });

  return summary;
}
