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
  title: {
    default: "VoltPay — Banking without borders",
    template: "%s — VoltPay",
  },
  description:
    "Premium stablecoin-native banking experience with instant settlement, card-grade usability, and security-first controls.",
  applicationName: "VoltPay",
  keywords: [
    "fintech",
    "stablecoins",
    "payments",
    "global banking",
    "cards",
    "instant settlement",
    "security",
  ],
  metadataBase: new URL("https://voltpay.example"),
  openGraph: {
    title: "VoltPay — Banking without borders",
    description:
      "Operate globally. Settle instantly. Keep full control with a premium stablecoin-native account.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoltPay — Banking without borders",
    description:
      "Premium, technical, and transparent. Instant payments and card controls built on modern rails.",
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
        className={`${geistSans.variable} ${geistMono.variable} min-h-dvh bg-[color:var(--background)] text-[color:var(--foreground)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
