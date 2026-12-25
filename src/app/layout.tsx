import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const interTight = localFont({
  src: "../fonts/InterTight-Variable.woff2",
  variable: "--font-inter-tight",
  weight: "400 500",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ordexe — Your online store, with orders on WhatsApp",
  description:
    "Launch a mobile-friendly online store in minutes, manage your catalog, and receive customer orders directly in your WhatsApp inbox — with zero commissions or transaction fees.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${interTight.variable} morrow-html loading antialiased`}
    >
      <body className="morrow-body m-0 bg-day text-ink font-sans text-[16px] leading-[1.5] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
