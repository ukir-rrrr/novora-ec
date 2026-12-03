"use client";

import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { useState, type FormEvent } from "react";
import FormField, { formInputClass } from "@/components/FormField";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 2000;

const SUBJECT_OPTIONS = [
  "商品について",
  "ご注文・配送について",
  "返品・交換について",
  "定期便について",
  "会員・ログインについて",
  "その他",
] as const;

/**
 * お問い合わせページ。
 *
 * 【重要】送信はダミー実装です。バックエンドAPI/メール送信を持たないため、
 * 入力の形式チェックのみ行い、成功メッセージを表示します。入力内容は保存・送信されません。
 */
export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = "お名前を入力してください。";
    } else if (name.trim().length > MAX_NAME_LENGTH) {
      nextErrors.name = `お名前は${MAX_NAME_LENGTH}文字以内で入力してください。`;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "メールアドレスの形式が正しくありません。";
    }
    if (!subject) {
      nextErrors.subject = "件名を選択してください。";
    }
    if (!message.trim()) {
      nextErrors.message = "お問い合わせ内容を入力してください。";
    } else if (message.trim().length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = `お問い合わせ内容は${MAX_MESSAGE_LENGTH}文字以内で入力してください。`;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    // ダミー送信：実メール送信・DB保存は行わない
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setSubject(SUBJECT_OPTIONS[0]);
    setMessage("");
    setErrors({});
    setSubmitted(false);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="お問い合わせ"
          description="商品・ご注文・定期便などに関するご質問はこちらからお送りください。営業時間内に順次ご返信いたします。"
        />
        <p className="mt-3 text-xs text-text/70">営業時間：平日10:00〜17:00（土日祝休み）</p>
      </div>

      {submitted ? (
        <div className="rounded-base bg-surface px-6 py-10 text-center">
          <h2 className="mb-3 text-lg font-medium tracking-wide text-text">送信内容を受け付けました</h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-base border border-main px-6 py-3 text-sm font-medium tracking-wider text-main transition-colors hover:bg-main hover:text-accent-2"
            >
              別のお問い合わせを送る
            </button>
            <Link
              href="/"
              className="rounded-base border border-accent-1 px-6 py-3 text-sm font-medium tracking-wider text-text transition-colors hover:border-main hover:text-main"
            >
              トップへ戻る
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 rounded-base border border-accent-1 p-6 sm:p-8"
        >
          <FormField label="お名前" htmlFor="name" error={errors.name}>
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

          <FormField label="件名" htmlFor="subject" error={errors.subject}>
            <select
              id="subject"
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={formInputClass(errors.subject)}
            >
              {SUBJECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="お問い合わせ内容" htmlFor="message" error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="ご質問内容をご記入ください"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${formInputClass(errors.message)} resize-y`}
            />
          </FormField>

          <button
            type="submit"
            className="mt-2 w-full rounded-base bg-main px-6 py-3 text-center text-sm font-medium tracking-wider text-accent-2 transition-colors hover:bg-main-dark"
          >
            送信する
          </button>

          <p className="text-center text-sm text-text/70">
            先に
            <Link
              href="/guide/faq"
              className="mx-1 font-medium text-main underline-offset-4 hover:text-main-dark hover:underline"
            >
              よくあるご質問
            </Link>
            もご確認ください。
          </p>
        </form>
      )}
    </div>
  );
}
