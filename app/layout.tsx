import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Outfit } from "next/font/google";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-clash",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Alpha Labs | Precision-Engineered Technology",
    template: "%s | The Alpha Labs",
  },
  description:
    "We build exceptional software, automate your workflows, and engineer AI solutions. Full-stack development, CRM automation, and tech consulting for ambitious businesses.",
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
    title: "The Alpha Labs | Precision-Engineered Technology",
    description:
      "We build exceptional software, automate your workflows, and engineer AI solutions.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The Alpha Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Alpha Labs | Precision-Engineered Technology",
    description:
      "We build exceptional software, automate your workflows, and engineer AI solutions.",
    images: ["/og-image.png"],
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
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
