"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useActionState,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import PriceTag from "@/components/PriceTag";
import { useCart, type CartItem } from "@/lib/cart-context";
import { getProductById, type Product } from "@/lib/data/products";
import { prefectures } from "@/lib/data/prefectures";
import {
  FREE_SHIPPING_THRESHOLD,
  calculateShippingFeeForPrefecture,
} from "@/lib/shipping";
import { submitOrder, type CheckoutActionState } from "./actions";
import SectionHeading from "@/components/SectionHeading";

interface ResolvedCartItem {
  item: CartItem;
  product: Product;
}

const PAYMENT_METHODS = [
  {
    key: "credit_card",
    label: "クレジットカード",
    note: "主要国際ブランドに対応（決済代行：KOMOJU）",
  },
  {
    key: "konbini",
    label: "コンビニ決済",
    note: "主要コンビニでお支払い（決済代行：KOMOJU）",
  },
  {
    key: "bank_transfer",
    label: "銀行振込",
    note: "指定の銀行口座へお振込み（決済代行：KOMOJU）",
  },
] as const;

type PaymentMethodKey = (typeof PAYMENT_METHODS)[number]["key"];

const initialActionState: CheckoutActionState = { error: null };

/**
 * 購入手続き（checkout）ページ。
 * 未ログイン時もゲスト購入として配送先を入力させる想定（会員認証との連携は未実装）。
 *
 * 金額（小計・送料・合計）はこのページ上でも表示するが、これはあくまで
 * ユーザーへの確認表示であり、実際に注文を確定するかどうかの判断・金額確定は
 * app/checkout/actions.ts のServer Action側でサーバー側の商品マスタから
 * 再計算した金額に基づいて行う（クライアント側の金額は信用しない）。
 */
export default function CheckoutPage() {
  const router = useRouter();
  const { items, isHydrated } = useCart();

  const resolvedItems: ResolvedCartItem[] = items
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is ResolvedCartItem => entry !== null);

  const [name, setName] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [prefecture, setPrefecture] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodKey>("credit_card");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [actionState, formAction] = useActionState(submitOrder, initialActionState);

  // localStorageからの復元完了後、カートが空であればカートページへ戻す
  // （このページの表示に必要なカート情報が存在しないため）。
  useEffect(() => {
    if (isHydrated && resolvedItems.length === 0) {
      router.replace("/cart");
    }
  }, [isHydrated, resolvedItems.length, router]);

  const subtotal = useMemo(
    () =>
      resolvedItems.reduce((sum, { item, product }) => {
        if (product.price == null) return sum;
        return sum + product.price * item.quantity;
      }, 0),
    [resolvedItems]
  );
  const shippingFee = useMemo(
    () => calculateShippingFeeForPrefecture(subtotal, prefecture),
    [subtotal, prefecture]
  );
  const total = subtotal + shippingFee;

  // Server Actionへ渡すカート内容。価格は含めず、productId・数量・購入プランのみを送る
  // （金額はactions.ts側でサーバーの商品マスタから再計算するため）。
  const cartItemsJson = useMemo(
    () =>
      JSON.stringify(
        items.map(({ productId, quantity, plan }) => ({ productId, quantity, plan }))
      ),
    [items]
  );

  /**
   * クライアント側の入力チェック。
   * あくまでUX向上（送信前に気づいてもらう）目的のものであり、
   * サーバー側検証（app/checkout/actions.ts）を代替するものではない。
   * フォームを経由しない直接のリクエストではこのチェックは通らないため、
   * サーバー側で同様の検証を必ず行っている。
   */
  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = "氏名を入力してください。";
    if (!/^\d{3}-?\d{4}$/.test(postalCode.trim())) {
      errors.postalCode = "郵便番号は「123-4567」の形式で入力してください。";
    }
    if (!prefecture) errors.prefecture = "都道府県を選択してください。";
    if (!address.trim()) errors.address = "住所を入力してください。";
    if (!/^[0-9()\-+ ]{10,}$/.test(phone.trim())) {
      errors.phone = "電話番号を正しく入力してください（半角数字）。";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "メールアドレスの形式が正しくありません。";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!validate()) {
      event.preventDefault();
    }
  }

  if (!isHydrated || resolvedItems.length === 0) {
    return <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16" />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Checkout"
          title="ご購入手続き"
        />
      </div>

      <form action={formAction} onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="cartItems" value={cartItemsJson} />

        <div className="grid gap-10 lg:grid-cols-3 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-2">
            {/* ご注文商品の確認 */}
            <section>
              <h2 className="mb-4 text-lg font-medium text-text">ご注文商品</h2>
              <div className="rounded-base">
                {resolvedItems.map(({ item, product }) => (
                  <div
                    key={`${item.productId}-${item.plan}`}
                    className="flex gap-4 border-b border-accent-1 py-4 first:pt-0 last:border-b-0"
                  >
                    <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-base bg-surface sm:w-20">
                      {product.imageUrl ? (
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-contain p-1.5 mix-blend-multiply"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-text sm:text-base">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-text/70">
                          数量 {item.quantity}
                        </p>
                      </div>
                      <PriceTag
                        price={product.price == null ? null : product.price * item.quantity}
                        className="text-sm sm:text-base"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 配送先情報 */}
            <section>
              <h2 className="mb-4 text-lg font-medium text-text">お届け先情報</h2>
              <div className="grid gap-4 rounded-base bg-accent-2 p-4 sm:grid-cols-2 sm:p-6">
                <Field
                  label="氏名"
                  htmlFor="name"
                  error={formErrors.name}
                  className="sm:col-span-2"
                >
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="山田 花子"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass(formErrors.name)}
                  />
                </Field>

                <Field label="郵便番号" htmlFor="postalCode" error={formErrors.postalCode}>
                  <input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="123-4567"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className={inputClass(formErrors.postalCode)}
                  />
                </Field>

                <Field label="都道府県" htmlFor="prefecture" error={formErrors.prefecture}>
                  <select
                    id="prefecture"
                    name="prefecture"
                    autoComplete="address-level1"
                    value={prefecture}
                    onChange={(e) => setPrefecture(e.target.value)}
                    className={inputClass(formErrors.prefecture)}
                  >
                    <option value="">選択してください</option>
                    {prefectures.map((pref) => (
                      <option key={pref} value={pref}>
                        {pref}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="住所（市区町村・番地・建物名）"
                  htmlFor="address"
                  error={formErrors.address}
                  className="sm:col-span-2"
                >
                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    placeholder="〇〇市〇〇町1-2-3 〇〇マンション101"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={inputClass(formErrors.address)}
                  />
                </Field>

                <Field label="電話番号" htmlFor="phone" error={formErrors.phone}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="09012345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass(formErrors.phone)}
                  />
                </Field>

                <Field label="メールアドレス" htmlFor="email" error={formErrors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="example@novora.jp"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass(formErrors.email)}
                  />
                </Field>
              </div>
            </section>

            {/* 決済方法 */}
            <section>
              <h2 className="mb-1 text-lg font-medium text-text">お支払い方法</h2>
              <p className="mb-4 text-xs text-text/70">
                クレジットカード・コンビニ決済・銀行振込に対応しています（決済代行：KOMOJU）。
              </p>
              <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="お支払い方法">
                {PAYMENT_METHODS.map((option) => (
                  <label
                    key={option.key}
                    className={`cursor-pointer rounded-base border px-4 py-4 transition-colors ${
                      paymentMethod === option.key
                        ? "border-main bg-main text-accent-2"
                        : "border-accent-1 bg-accent-2 text-text hover:border-main"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.key}
                      checked={paymentMethod === option.key}
                      onChange={() => setPaymentMethod(option.key)}
                      className="sr-only"
                    />
                    <span className="block text-sm font-medium">{option.label}</span>
                    <span
                      className={`mt-1 block text-xs ${
                        paymentMethod === option.key ? "text-accent-2/80" : "text-text/70"
                      }`}
                    >
                      {option.note}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* ご注文内容サマリー・確定ボタン */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-4 rounded-base bg-surface p-6">
              <h2 className="text-lg font-medium text-text">ご注文内容</h2>

              <div className="flex items-center justify-between text-sm text-text/80">
                <span>小計</span>
                <PriceTag price={subtotal} className="text-sm" />
              </div>

              <div className="flex items-center justify-between text-sm text-text/80">
                <span>送料</span>
                {shippingFee === 0 ? (
                  <span className="text-sm font-medium text-main">無料</span>
                ) : (
                  <PriceTag price={shippingFee} className="text-sm" />
                )}
              </div>

              <p className="text-xs leading-relaxed text-text/70">
                {shippingFee === 0
                  ? "送料無料の対象です。"
                  : `${FREE_SHIPPING_THRESHOLD.toLocaleString()}円（税込）以上のご注文で送料無料になります。`}
                <br />
                送料は配送先の都道府県により異なります（本州:600円／四国・九州・北海道・沖縄:1,000円、税込）。都道府県を選択すると自動で反映されます。
              </p>

              <div className="flex items-center justify-between border-t border-accent-1 pt-4 text-base font-medium text-text">
                <span>合計（税込）</span>
                <PriceTag price={total} className="text-lg" />
              </div>

              {actionState.error && (
                <p role="alert" className="rounded-base bg-error/10 px-3 py-2 text-xs text-error">
                  {actionState.error}
                </p>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-base bg-main px-6 py-3 text-center text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
              >
                注文を確定する
              </button>

              <p className="text-xs leading-relaxed text-text/70">
                「注文を確定する」を押すと、
                <Link href="/legal" className="underline-offset-2 hover:text-main hover:underline">
                  特定商取引法に基づく表記
                </Link>
                （返品・引き渡し等）に同意したものとみなされます。ご購入手続き完了後、通常2〜3営業日で発送いたします。
              </p>

              <Link
                href="/cart"
                className="text-center text-xs text-text/70 underline-offset-2 transition-colors hover:text-main hover:underline"
              >
                カートに戻る
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-base border bg-accent-2 px-3 py-2 text-sm text-text outline-none transition-colors focus:border-main ${
    error ? "border-error" : "border-accent-1"
  }`;
}

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

function Field({ label, htmlFor, error, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-text/80">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-error">{error}</p>}
    </div>
  );
}
