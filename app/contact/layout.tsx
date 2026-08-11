import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ | NOVORA",
  description: "NOVORAへのお問い合わせフォームです。商品・ご注文・定期便についてご連絡ください。",
};

export default function ContactLayout({ children }: LayoutProps<"/contact">) {
  return children;
}
