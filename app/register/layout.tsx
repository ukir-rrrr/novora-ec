import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "会員登録 | NOVORA",
  description: "NOVORAの会員登録ページです。",
};

export default function RegisterLayout({ children }: LayoutProps<"/register">) {
  return children;
}
