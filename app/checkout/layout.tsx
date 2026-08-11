import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "購入手続き | NOVORA",
  description: "NOVORAの購入手続きページ。お届け先・お支払い方法をご入力ください。",
};

export default function CheckoutLayout({ children }: LayoutProps<"/checkout">) {
  return children;
}
