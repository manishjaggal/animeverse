import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ProgressBar from '@/components/NProgress';
import { Suspense } from 'react';
import QueryProvider from "@/components/QueryProvider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Animeverse",
  description: "Animeverse: Your ultimate destination for discovering and watching a vast collection of anime series and movies for free. Stream the latest episodes and timeless classics with a beautiful, modern experience.",
  openGraph: {
    title: "Animeverse",
    description: "Animeverse: Your ultimate destination for discovering and watching a vast collection of anime series and movies for free. Stream the latest episodes and timeless classics.",
    url: "https://animeverse.app",
    siteName: "Animeverse",
    images: [
      {
        url: "/images/anibox_og_default.png",
        width: 1200,
        height: 630,
        alt: "Animeverse Logo"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Animeverse",
    description: "Animeverse: Your ultimate destination for discovering and watching a vast collection of anime series and movies for free. Stream the latest episodes and timeless classics.",
    images: ["/images/anibox_og_default.png"]
  },
  icons: {
    icon: "/images/anibox_og_default.png",
    shortcut: "/favicon.ico",
    apple: "/images/anibox_og_default.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#0a0a0f" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <QueryProvider>
          <Suspense fallback={null}>
            <ProgressBar />
          </Suspense>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
