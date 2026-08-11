import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "マイページ | NOVORA",
  description: "NOVORAのマイページ。購入履歴・定期便管理をご確認いただけます。",
};

export default function MypageLayout({ children }: LayoutProps<"/mypage">) {
  return children;
}
