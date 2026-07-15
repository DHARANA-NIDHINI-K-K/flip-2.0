import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Developer | Portfolio & Memory Game",
  description: "Recruiter-friendly frontend developer portfolio built with Next.js App Router and Tailwind CSS. Features custom projects, technical skill sheets, and an interactive dark neon memory matching game.",
  keywords: ["Next.js", "React Matching Game", "Tailwind CSS", "Developer Portfolio", "TypeScript Web Application"],
  authors: [{ name: "Alex Developer" }]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#070B19] text-white">
        {children}
      </body>
    </html>
  );
}
