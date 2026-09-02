import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grid landing page by Mr.Seager",
  description: "Grid landing page created using Next.JS, TypeScript, Tailwind",
  icons: { 
    icon: "/images/favicon-32x32.png", 
  },
  openGraph: {
    title: "Grid landing page by Mr.Seager",
    description: "Grid landing page created using Next.JS, TypeScript, Tailwind",
    images: [
      {
        url: "/images/preview.jpg",
        width: 1440,
        height: 1056,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/preview.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
