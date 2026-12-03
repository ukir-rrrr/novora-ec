import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ | NOVORA",
  description: "NOVORAへのお問い合わせフォームです。サロン品質の美容商材に関するご質問・ご注文・定期便・導入のご相談はこちらから。",
};

export default function ContactLayout({ children }: LayoutProps<"/contact">) {
  return children;
}
