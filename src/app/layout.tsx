// Last modified: 2026-05-03 20:05 IST

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {
  OG_IMAGE_URL,
  SITE_CANONICAL,
  SITE_DESCRIPTION,
  SITE_ORIGIN,
} from "@/site-config";

const font = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const pageTitle =
  "Demat Account Charges Comparison (India) | Annual Cost Calculator";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: pageTitle,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_CANONICAL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: pageTitle,
    description: SITE_DESCRIPTION,
    url: SITE_CANONICAL,
    siteName: "LetsThinkWise",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Demat charges comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${font.variable} font-sans`}>{children}</body>
    </html>
  );
}
