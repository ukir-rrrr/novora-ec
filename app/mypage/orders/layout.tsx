import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "購入履歴 | NOVORA",
  description: "NOVORAの購入履歴一覧です。",
};

export default function MypageOrdersLayout({ children }: LayoutProps<"/mypage/orders">) {
  return children;
}
