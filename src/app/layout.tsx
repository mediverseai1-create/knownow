import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
const font = Outfit({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "KnowNow — the answer engine for sales teams",
  description: "Answer buyer questions in seconds and finish RFPs and security questionnaires in minutes, with sources.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${font.variable} font-sans`}>{children}</body></html>;
}
