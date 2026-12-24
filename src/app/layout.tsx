import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
const font = Outfit({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "KnowNow | AI Answer Engine for B2B Revenue Teams",
  description: "AI analyzes your company knowledge, decides what the evidence supports and automates cited responses to buyer questions, RFPs and security reviews.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${font.variable} font-sans`}>{children}</body></html>;
}
