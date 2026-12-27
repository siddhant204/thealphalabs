import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Alpha Labs | Custom software. Built to scale.",
    template: "%s | The Alpha Labs",
  },
  description: "We build digital products, AI workflows and connected systems.",
  keywords: [
    "software development",
    "tech consulting",
    "CRM automation",
    "AI solutions",
    "full-stack development",
    "web development",
    "mobile apps",
  ],
  authors: [{ name: "The Alpha Labs" }],
  creator: "The Alpha Labs",
  metadataBase: new URL("https://thealphalabs.io"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thealphalabs.io",
    siteName: "The Alpha Labs",
    title: "The Alpha Labs | Custom software. Built to scale.",
    description:
      "We build digital products, AI workflows and connected systems.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "The Alpha Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Alpha Labs | Custom software. Built to scale.",
    description:
      "We build digital products, AI workflows and connected systems.",
    images: ["/opengraph-image"],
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
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-background text-foreground antialiased flex flex-col">
        <SmoothScroll />
        <Nav />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
