import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ご注文完了 | NOVORA",
  description: "NOVORAのご注文完了ページです。",
};

export default function CheckoutCompleteLayout({ children }: LayoutProps<"/checkout/complete">) {
  return children;
}
