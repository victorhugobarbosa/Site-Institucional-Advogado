import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VH Advocacia | Especialistas em Direito Civil",
  description: "Escritório de advocacia de alto padrão focado em excelência jurídica e defesa intransigente dos seus direitos. Especialistas em Direito Civil, Criminal, Empresarial e Família.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-offwhite text-navy-900`}
      >
        {children}
      </body>
    </html>
  );
}
