import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "泡泡尾巴寵物洗護 | 專業寵物美容與洗澡",
  description:
    "泡泡尾巴寵物洗護提供犬貓洗澡、美容修剪、皮毛護理與接送預約，讓毛孩乾淨、放鬆又被溫柔照顧。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
