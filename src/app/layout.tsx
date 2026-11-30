import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Thực Chiến Team — Profile Website",
  description:
    "Website giới thiệu tổng quan đội ngũ PM, BA, FE, BE và hồ sơ năng lực từng thành viên.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
