import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Ninlanee Farm - ตำนานไก่ชนแข้งหน้า",
  description: "ระบบทะเบียนและประวัติไก่ชนนิลลนาถ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${kanit.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
