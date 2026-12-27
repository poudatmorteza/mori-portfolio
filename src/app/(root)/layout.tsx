import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  verification: { google: "n0f-RNTP2xa35k-e6OIh0Mf3-ajhjy4T5H_DnWDWxnA" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">{children}</body>
    </html>
  );
}
