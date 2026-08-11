"use client";

import { useSyncExternalStore, type ReactNode } from "react";

/**
 * ダミー認証における「ログイン中ユーザー」の情報。
 * パスワードやトークン等の秘匿情報はこの型・ストア・localStorageのいずれにも
 * 一切保持しない（保持してよいのは表示用の氏名とメールアドレスのみ）。
 */
export interface AuthUser {
  name: string;
  email: string;
}

const AUTH_STORAGE_KEY = "novora-auth-user";
// 会員登録時に入力された氏名を、同じブラウザでの以後のダミーログイン時にも
// 表示できるようにするための補助データ（メールアドレス→氏名の対応のみ）。
// これも認証情報ではなく表示目的の簡易データであり、パスワードは含まない。
const KNOWN_PROFILES_STORAGE_KEY = "novora-known-profiles";

/**
 * ============================================================================
 * 【重要】このモジュールはダミー認証の実装です。
 * ============================================================================
 * NOVORAは現時点でバックエンドAPI/DBを持たないモックMVPのため、実際の
 * パスワードハッシュ化・サーバー側でのユーザー照合・セッション/トークン発行は
 * 一切行っていません。ログイン・会員登録処理は、入力されたメールアドレスが
 * メール形式であり、パスワードが規定の形式チェックを満たすことのみを確認し、
 * それが通れば無条件に「ログイン成功」として扱う簡易的なクライアント側実装です。
 * 本番実装時は、この一式をバックエンドの認証API呼び出しに置き換える必要があります。
 * ============================================================================
 */

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;
  const user = value as Record<string, unknown>;
  return typeof user.name === "string" && typeof user.email === "string";
}

let userSnapshot: AuthUser | null = null;
let isInitializedFromStorage = false;
const listeners = new Set<() => void>();

function loadUserFromStorage(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isAuthUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function persistUser(user: AuthUser | null) {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // プライベートモード等でlocalStorageが使えない場合は保存をスキップする
  }
}

function loadKnownProfiles(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KNOWN_PROFILES_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string") result[key] = value;
    }
    return result;
  } catch {
    return {};
  }
}

function rememberProfile(email: string, name: string) {
  if (typeof window === "undefined") return;
  try {
    const profiles = loadKnownProfiles();
    profiles[email.toLowerCase()] = name;
    window.localStorage.setItem(KNOWN_PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // ignore
  }
}

function deriveNameFromEmail(email: string): string {
  const localPart = email.split("@")[0]?.trim();
  return localPart && localPart.length > 0 ? localPart : "ゲスト";
}

function setUser(next: AuthUser | null) {
  userSnapshot = next;
  persistUser(next);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): AuthUser | null {
  if (!isInitializedFromStorage) {
    userSnapshot = loadUserFromStorage();
    isInitializedFromStorage = true;
  }
  return userSnapshot;
}

function getServerSnapshot(): AuthUser | null {
  return null;
}

// クライアントでのマウント完了（localStorageの実際の値を参照してよいタイミング）を
// 判定するための、値を持たない外部ストア。cart-context.tsxと同じ手法。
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
 * ダミーログイン処理。
 * パスワードの照合は行わない（呼び出し前のフォーム側で形式チェックのみ実施する想定）。
 * パスワード自体はこの関数の外に持ち出さず、状態にも保存しない。
 * 同じブラウザで以前に会員登録した実績があるメールアドレスであれば、その氏名を
 * 表示用に復元する。それ以外はメールアドレスのローカル部から仮の表示名を作る。
 */
function loginWithDummyAuth(email: string): AuthUser {
  const normalizedEmail = email.trim();
  const profiles = loadKnownProfiles();
  const name = profiles[normalizedEmail.toLowerCase()] ?? deriveNameFromEmail(normalizedEmail);
  const user: AuthUser = { name, email: normalizedEmail };
  setUser(user);
  return user;
}

/**
 * ダミー会員登録処理。
 * 実際のユーザーテーブルへの保存・重複チェック・パスワードのハッシュ化は行わない。
 * パスワードは呼び出し元（フォーム）での確認用パスワードとの一致チェックにのみ
 * 使用され、この関数には渡さない／保存しない。
 */
function registerWithDummyAuth(name: string, email: string): AuthUser {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  rememberProfile(trimmedEmail, trimmedName);
  const user: AuthUser = { name: trimmedName, email: trimmedEmail };
  setUser(user);
  return user;
}

function logoutFromStore() {
  setUser(null);
}

/**
 * 認証状態管理のProvider。
 * 実体はモジュールレベルの外部ストア（useSyncExternalStore）のため、
 * このコンポーネント自体は子要素をそのまま描画するだけで、状態のブリッジは行わない
 * （lib/cart-context.tsxと同じパターン）。
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  return children;
}

export function useAuth() {
  const user = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot
  );

  return {
    user,
    isLoggedIn: user !== null,
    isHydrated,
    login: loginWithDummyAuth,
    register: registerWithDummyAuth,
    logout: logoutFromStore,
  };
}
