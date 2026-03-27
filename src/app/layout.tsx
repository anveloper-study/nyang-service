import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-family-display",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-family-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "냥냥 서비스 약관동의",
  description: "고양이 숭배 약관에 동의하시겠습니까? 🐱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`h-full antialiased ${plusJakartaSans.variable} ${beVietnamPro.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
