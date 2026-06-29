import type { Metadata } from "next";
import { Lora, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-display",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Trust America Project — A New Economic Operating System",
    template: "%s · Trust America Project",
  },
  description:
    "Abolish the income tax and the payroll tax. Fund the nation through a minority share of big-business growth. Make health care affordable through competition and transparent prices. The American Shareholder Trust and the American Healthcare Trust — a Clean Slate plan for the United States.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lora.variable} ${nunitoSans.variable}`}>
      <body className="min-h-screen antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
