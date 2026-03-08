import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ConvertLab — AI Landing Page Generator",
  description:
    "AI landing page generator trained on direct-response marketing frameworks. Generate conversion-optimized pages with built-in A/B testing.",
  openGraph: {
    title: "ConvertLab — AI Landing Page Generator",
    description:
      "Stop generating generic AI pages. ConvertLab bakes direct-response marketing frameworks into every page it creates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
