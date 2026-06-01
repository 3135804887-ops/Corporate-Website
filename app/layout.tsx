import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "清序软件服务工作室 | 小企业与个人品牌的软件开发伙伴",
  description:
    "面向小企业、工作室和个人品牌的软件开发服务，从需求梳理、范围确认、分阶段交付到上线维护，帮助客户从第一个官网、小程序或内部系统开始。",
  openGraph: {
    title: "清序软件服务工作室",
    description:
      "先把业务流程讲清楚，再决定系统怎么做。适合从第一个官网、第一个小程序、第一个内部系统开始。",
    type: "website",
    locale: "zh_CN",
  },
  icons: {
    icon: "/images/qingxu-ai-mark-cropped.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f4ee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
