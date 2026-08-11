import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ログイン | NOVORA",
  description: "NOVORA会員ログインページです。",
};

export default function LoginLayout({ children }: LayoutProps<"/login">) {
  return children;
}
