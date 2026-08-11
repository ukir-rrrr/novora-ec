import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "定期便管理 | NOVORA",
  description: "NOVORAの定期便管理ページです。休止・解約のお手続きができます。",
};

export default function MypageSubscriptionLayout({ children }: LayoutProps<"/mypage/subscription">) {
  return children;
}
