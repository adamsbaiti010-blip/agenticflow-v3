import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "AgenticFlow | Custom AI Automation for Small Business",
  description: "Stop wasting hours on repetitive tasks. AgenticFlow builds custom AI agents that automate your operations, from booking to invoicing.",
  keywords: ["AI automation", "small business AI", "AI agents", "business efficiency", "AgenticFlow"],
  openGraph: {
    title: "AgenticFlow | AI Automation Agency",
    description: "Put your business on Auto-Pilot with custom AI workers.",
    url: "https://agenticflow.ai",
    siteName: "AgenticFlow",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgenticFlow | AI Automation Agency",
    description: "Custom AI agents that give you back 20+ hours every week.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-indigo-500/30`}
      >
        {children}
      </body>
    </html>
  );
}
