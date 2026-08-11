import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

/** login/registerなど簡易フォーム共通のラベル・エラー表示付きフィールドラッパー。 */
export default function FormField({
  label,
  htmlFor,
  error,
  className = "",
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-text/80">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** login/register共通の入力欄クラス。エラー時は枠を赤くする。 */
export function formInputClass(error?: string) {
  return `w-full rounded-base border bg-accent-2 px-3 py-2 text-sm text-text outline-none transition-colors focus:border-main ${
    error ? "border-red-400" : "border-accent-1"
  }`;
}
