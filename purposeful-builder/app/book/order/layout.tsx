import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Order The Boy and Addictions | Delivery Across Nigeria" },
  description:
    "Order The Boy and Addictions for yourself, or support the School Outreach Program so students can read it. Pay online or by bank transfer.",
  alternates: { canonical: "https://austinokechukwu.com/book/order" },
};

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
