import '@/app/globals.css';
import type { Metadata, Viewport } from "next";
import { Syne } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};


const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  preload: true,
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tendrra - AI-Powered Solutions",
  description:
    "An AI Power Service Agency Help With Enterprise Grade Solutions",
  openGraph: {
    images: [
      {
        url: '', // You can change this to your preferred OG image
        width: 1200,
        height: 630,
        alt: "Tendrra Open Graph Image",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${syne.variable} font-sans antialiased bg-black text-white`}
        suppressHydrationWarning
      >

        <Providers>
          <NuqsAdapter>
            {children}
          </NuqsAdapter>
          <Toaster />
        </Providers>


      </body>
    </html>
  );
}