import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EkoRota — Gürültüden kurtul. Rotanı bul.",
  description:
    "Piyasa verilerini, haberleri ve yatırım davranışını tek bir net görünümde buluşturan yapay zekâ destekli karar platformu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
