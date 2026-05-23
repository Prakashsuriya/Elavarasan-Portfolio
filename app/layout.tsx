import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "K. Elavarasan | Dialysis Technologist",
  description:
    "Premium futuristic healthcare-tech portfolio for K. Elavarasan, Dialysis Technologist specializing in renal care, hemodialysis, CRRT, and patient monitoring.",
  keywords: [
    "K. Elavarasan",
    "Dialysis Technologist",
    "Hemodialysis",
    "Renal Care",
    "CRRT",
    "Healthcare Portfolio",
    "Vellore",
  ],
  authors: [{ name: "K. Elavarasan" }],
  openGraph: {
    title: "K. Elavarasan | Dialysis Technologist",
    description:
      "Delivering compassionate renal care through clinical excellence and modern dialysis technology.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
