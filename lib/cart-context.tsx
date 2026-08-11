"use client";

import { useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { PurchasePlan } from "@/components/SubscriptionToggle";

/**
 * カート内商品1件分の情報。
 * 同一商品でも購入プラン（都度購入/定期便）が異なる場合は別項目として扱う。
 */
export interface CartItem {
  productId: string;
  quantity: number;
  plan: PurchasePlan;
}

const CART_STORAGE_KEY = "novora-cart";
const EMPTY_ITEMS: CartItem[] = [];

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.productId === "string" &&
    typeof item.quantity === "number" &&
    Number.isFinite(item.quantity) &&
    (item.plan === "once" || item.plan === "subscription")
  );
}

/**
 * カート状態を保持する、Reactの外側にあるシンプルなクライアント側ストア。
 * localStorageへの読み書きはすべてブラウザ内で完結し、サーバーへの送信・
 * 在庫チェック・決済処理は一切行わない（決済連携はcheckoutページで別途実装）。
 * useSyncExternalStoreで参照することでSSR/CSRのスナップショット差異を安全に扱う。
 */
let cartSnapshot: CartItem[] = EMPTY_ITEMS;
let isInitializedFromStorage = false;
const listeners = new Set<() => void>();

function loadFromStorage(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return EMPTY_ITEMS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;
    const items = parsed.filter(isCartItem).map((item) => ({
      ...item,
      quantity: Math.max(1, Math.floor(item.quantity)),
    }));
    return items.length > 0 ? items : EMPTY_ITEMS;
  } catch {
    return EMPTY_ITEMS;
  }
}

function persist(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // プライベートモード等でlocalStorageが使えない場合は保存をスキップする
  }
}

function setCart(next: CartItem[]) {
  cartSnapshot = next;
  persist(next);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): CartItem[] {
  if (!isInitializedFromStorage) {
    cartSnapshot = loadFromStorage();
    isInitializedFromStorage = true;
  }
  return cartSnapshot;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function addItemToStore(productId: string, quantity: number, plan: PurchasePlan) {
  const current = getSnapshot();
  const safeQuantity = Math.max(1, Math.floor(quantity) || 1);
  const existing = current.find(
    (item) => item.productId === productId && item.plan === plan
  );
  if (existing) {
    setCart(
      current.map((item) =>
        item.productId === productId && item.plan === plan
          ? { ...item, quantity: item.quantity + safeQuantity }
          : item
      )
    );
    return;
  }
  setCart([...current, { productId, quantity: safeQuantity, plan }]);
}

function updateQuantityInStore(
  productId: string,
  plan: PurchasePlan,
  quantity: number
) {
  const current = getSnapshot();
  const safeQuantity = Math.max(1, Math.floor(quantity) || 1);
  setCart(
    current.map((item) =>
      item.productId === productId && item.plan === plan
        ? { ...item, quantity: safeQuantity }
        : item
    )
  );
}

function removeItemFromStore(productId: string, plan: PurchasePlan) {
  const current = getSnapshot();
  setCart(
    current.filter((item) => !(item.productId === productId && item.plan === plan))
  );
}

function clearCartInStore() {
  setCart(EMPTY_ITEMS);
}

// クライアントでのマウント完了（localStorageの実際の値を参照してよいタイミング）を
// 判定するための、値を持たない外部ストア。setStateをeffect内で呼ばずに済む標準的な手法。
function subscribeHydration() {
  return () => {};
}
function getHydratedSnapshot() {
  return true;
}
function getServerHydrationSnapshot() {
  return false;
}

/**
 * カート状態管理のProvider。
 * 実体はモジュールレベルの外部ストア（useSyncExternalStore）のため、
 * このコンポーネント自体は子要素をそのまま描画するだけで、状態のブリッジは行わない。
 */
export function CartProvider({ children }: { children: ReactNode }) {
  return children;
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return {
    items,
    itemCount,
    isHydrated,
    addItem: addItemToStore,
    updateQuantity: updateQuantityInStore,
    removeItem: removeItemFromStore,
    clearCart: clearCartInStore,
  };
}
