import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "react-odontogram/style.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Clínica LS - Dra. Lohana Evellyn | Odontograma Digital",
  description: "Clínica odontológica com sistema digital de odontograma interativo. Tecnologia e cuidado com seu sorriso em Fortaleza, CE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
