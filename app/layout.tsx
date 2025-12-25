import type { Metadata } from "next";
import { Geist, Geist_Mono, Cherry_Bomb_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cherryBomb = Cherry_Bomb_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cherry-bomb",
});

export const metadata: Metadata = {
  title: "Foodie",
  description: "Find and explore amazing food spots",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cherryBomb.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
