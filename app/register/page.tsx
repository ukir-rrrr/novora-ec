"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import FormField, { formInputClass } from "@/components/FormField";
import { useAuth } from "@/lib/auth-context";
import SectionHeading from "@/components/SectionHeading";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_NAME_LENGTH = 100;

/**
 * 会員登録ページ。
 *
 * 【重要】ここで行っているのはダミー会員登録です。バックエンドAPI/DBを持たないため、
 * 実際のユーザーテーブルへの保存・重複チェック・パスワードのハッシュ化は行いません。
 * 入力内容の形式チェック（必須項目・メール形式・パスワード確認一致）のみを行い、
 * 通れば無条件に登録成功＝ログイン状態として扱います（lib/auth-context.tsx参照）。
 * パスワードは確認用パスワードとの一致チェックにのみ使用し、どこにも保存しません。
 */
export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoggedIn, isHydrated } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // すでにダミーログイン済みの場合はマイページへ誘導する
  useEffect(() => {
    if (isHydrated && isLoggedIn) {
      router.replace("/mypage");
    }
  }, [isHydrated, isLoggedIn, router]);

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = "氏名を入力してください。";
    } else if (name.trim().length > MAX_NAME_LENGTH) {
      nextErrors.name = `氏名は${MAX_NAME_LENGTH}文字以内で入力してください。`;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "メールアドレスの形式が正しくありません。";
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `パスワードは${MIN_PASSWORD_LENGTH}文字以上で入力してください。`;
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "確認用パスワードが一致しません。";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    // ダミー会員登録：実データの保存は行わず、氏名・メールアドレスをログイン状態として保持する。
    register(name, email);
    router.push("/mypage");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Register"
          title="会員登録"
          align="center"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 rounded-base border border-accent-1 bg-accent-2 p-6 sm:p-8"
      >
        <FormField label="氏名" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="山田 花子"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={formInputClass(errors.name)}
          />
        </FormField>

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
            autoComplete="new-password"
            placeholder="8文字以上"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={formInputClass(errors.password)}
          />
        </FormField>

        <FormField
          label="パスワード（確認用）"
          htmlFor="confirmPassword"
          error={errors.confirmPassword}
        >
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="もう一度入力してください"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={formInputClass(errors.confirmPassword)}
          />
        </FormField>

        <button
          type="submit"
          className="mt-2 w-full rounded-base bg-main px-6 py-3 text-center text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
        >
          会員登録する
        </button>

        <p className="text-center text-sm text-text/80">
          すでに会員の方は
          <Link
            href="/login"
            className="ml-1 font-medium text-main underline-offset-2 hover:underline"
          >
            ログイン
          </Link>
          へ
        </p>
      </form>
    </div>
  );
}
