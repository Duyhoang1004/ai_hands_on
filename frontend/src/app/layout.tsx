import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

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
    <html lang="vi" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="min-h-screen bg-[#F8FAFC] font-[family-name:var(--font-sans)] text-[#1E293B] antialiased selection:bg-[#2563EB]/15 selection:text-[#1E293B]">
        <a
          href="#team-members"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          Bỏ qua đến danh sách thành viên
        </a>
        {children}
      </body>
    </html>
  );
}
