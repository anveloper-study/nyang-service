import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
