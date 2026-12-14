import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Kondo: a tidy Downloads folder, without the tidying",
  description:
    "Kondo labels every file you download, names your screenshots, and finds the right file when a website asks for one. Free, open source, and it runs entirely on your Mac.",
  openGraph: {
    title: "Kondo: a tidy Downloads folder, without the tidying",
    description:
      "Free and open-source Mac app that labels your downloads, names your screenshots and finds the right file for uploads. Runs entirely on your Mac.",
    url: site.url,
    siteName: "Kondo",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fbf9f6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
