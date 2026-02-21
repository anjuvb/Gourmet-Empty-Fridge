import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "Gourmet Empty Fridge",
  description: "Scraps to stars recipe generator"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className="font-serif bg-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}
