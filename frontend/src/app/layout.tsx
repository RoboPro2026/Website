import type { Metadata } from "next";
import { Noto_Sans_JP, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// 本文・日本語見出し用
const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

// 英字ディスプレイ用
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// メタ情報・ラベル用
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "長岡技科大ロボコンプロジェクト",
  description: "長岡技術科学大学ロボコンプロジェクトの公式サイト。活動内容、大会実績、メンバー募集、ご支援の案内を掲載しています。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSansJP.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased bg-paper text-ink`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
