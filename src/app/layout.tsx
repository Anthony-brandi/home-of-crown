import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Home of Crown Services | Premium Window Cleaning — Bay Area",
  description:
    "Bay Area's premier window cleaning company. Residential, commercial, high-rise, solar panel cleaning, and more. Serving San Francisco, Oakland, Marin, and the Peninsula.",
  keywords:
    "window cleaning, Bay Area, San Francisco, premium window cleaning, residential, commercial",
  openGraph: {
    title: "Home of Crown Services | Premium Window Cleaning",
    description: "Bay Area's premier window cleaning company.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className={`${geistSans.variable} ${playfair.variable} antialiased`}>{children}</body>
    </html>
  );
}
