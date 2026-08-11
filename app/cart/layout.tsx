import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "カート | NOVORA",
  description: "NOVORAのショッピングカート。ご注文内容の確認・変更ができます。",
};

export default function CartLayout({ children }: LayoutProps<"/cart">) {
  return children;
}
