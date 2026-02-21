import type { Metadata } from "next";
import { Geist, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DirectNest - Own Your Bookings",
  description: "Direct booking websites for Airbnb & Vrbo hosts. Own your bookings, keep your revenue.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js" strategy="beforeInteractive" />
      </head>
      <body
        className={`${geistSans.variable} ${montserrat.variable} min-h-screen overflow-x-hidden selection:bg-[#c1ff72] selection:text-neutral-900 text-neutral-900 font-sans bg-neutral-100 relative antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
