import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const themeScript = `
  (function () {
    var theme = "light";
    var storageKey = "ekorota-theme";

    try {
      var savedTheme = window.localStorage.getItem(storageKey)
        || window.localStorage.getItem("ekorota-landing-theme");
      theme = savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      window.localStorage.setItem(storageKey, theme);
    } catch (error) {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    document.documentElement.dataset.theme = theme;
  })();
`;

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
    <html
      lang="tr"
      className={`h-full antialiased ${geist.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script id="ekorota-theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </body>
    </html>
  );
}
