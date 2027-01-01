import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhrubaa.vercel.app"),
  title: "dhruba",
  description: "frontend dev · swe · cpist",
  icons: { icon: "/avatar.jpg", apple: "/avatar.jpg" },
  openGraph: {
    title: "dhruba",
    description: "frontend dev · swe · cpist",
    url: "https://dhrubaa.vercel.app",
    siteName: "dhruba",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@buildwithdhruba" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
