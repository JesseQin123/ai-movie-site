import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brandFull}`,
    template: `%s · ${SITE.brandShort}`
  },
  description: SITE.tagline,
  openGraph: {
    title: SITE.brandFull,
    description: SITE.tagline,
    url: SITE.url,
    siteName: SITE.brandFull,
    locale: "zh_CN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.brandFull,
    description: SITE.tagline
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
