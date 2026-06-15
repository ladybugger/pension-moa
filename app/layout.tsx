import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "펜션모아 | 한국관광공사 인증 특별한 펜션",
  description: "한국관광공사(세이프스테이·한국관광 품질인증)에서 소개된 특별한 펜션과 독채·풀빌라를 엄선해 보여주는 여행자 위한 웹사이트. 프라이빗하고 감성적인 숙소를 찾아보세요.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F7F4] text-[#1C2526]">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
