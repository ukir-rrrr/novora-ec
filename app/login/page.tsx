"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import FormField, { formInputClass } from "@/components/FormField";
import { useAuth } from "@/lib/auth-context";
import SectionHeading from "@/components/SectionHeading";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

/**
 * ログインページ。
 *
 * 【重要】ここで行っているのはダミー認証です。バックエンドAPI/DBを持たないため、
 * 実際のパスワード照合・ハッシュ化・セッション発行は行いません。
 * 入力されたメールアドレスがメール形式であり、パスワードが最低文字数を満たして
 * いることのみをクライアント側でチェックし、通れば無条件にログイン成功として
 * 扱います（lib/auth-context.tsx参照）。パスワードそのものはどこにも保存しません。
 */
export default function LoginPage() {
  const router = useRouter();
  const { login, isLoggedIn, isHydrated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // すでにダミーログイン済みの場合はマイページへ誘導する
  useEffect(() => {
    if (isHydrated && isLoggedIn) {
      router.replace("/mypage");
    }
  }, [isHydrated, isLoggedIn, router]);

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "メールアドレスの形式が正しくありません。";
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `パスワードは${MIN_PASSWORD_LENGTH}文字以上で入力してください。`;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    // ダミー認証：パスワードの実際の照合は行わず、形式チェックのみでログイン成功とする。
    login(email);
    router.push("/mypage");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Login"
          title="ログイン"
          align="center"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 rounded-base border border-accent-1 bg-accent-2 p-6 sm:p-8"
      >
        <FormField label="メールアドレス" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="example@novora.jp"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={formInputClass(errors.email)}
          />
        </FormField>

        <FormField label="パスワード" htmlFor="password" error={errors.password}>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="8文字以上"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={formInputClass(errors.password)}
          />
        </FormField>

        <button
          type="submit"
          className="mt-2 w-full rounded-base bg-main px-6 py-3 text-center text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
        >
          ログイン
        </button>

        <p className="text-center text-sm text-text/80">
          はじめてご利用の方は
          <Link
            href="/register"
            className="ml-1 font-medium text-main underline-offset-2 hover:underline"
          >
            会員登録
          </Link>
          へ
        </p>
      </form>
    </div>
  );
}
