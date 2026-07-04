import { Metadata } from "next";
import { ProductsHero } from "./ProductsHero";
import { ProductShowcase } from "./ProductShowcase";

export const metadata: Metadata = {
  title: "Products | The Alpha Labs",
  description: "Explore the products built by The Alpha Labs. From Fleet Manager to custom solutions, we build tools that solve real problems for real businesses.",
  openGraph: {
    title: "Products | The Alpha Labs",
    description: "Explore the products built by The Alpha Labs. From Fleet Manager to custom solutions, we build tools that solve real problems for real businesses.",
    url: "https://thealphalabs.io/products",
    siteName: "The Alpha Labs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | The Alpha Labs",
    description: "Explore the products built by The Alpha Labs. Tools that solve real problems for real businesses.",
  },
};

export default function ProductsPage() {
  return (
    <main className="bg-alpha-black">
      <ProductsHero />
      <ProductShowcase />
    </main>
  );
}
