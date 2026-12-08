
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "لَمّة | ألعاب تجمعنا",
  description: "لَمّة، علامة بحرينية متخصصة في تصميم ألعاب البطاقات والطاولة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
