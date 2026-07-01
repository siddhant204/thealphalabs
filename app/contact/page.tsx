import { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Alpha Labs. Let's discuss your project and how we can help you build exceptional software.",
};

export default function ContactPage() {
  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-alpha-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-alpha-ink mb-6">
            Let&apos;s Build Something{" "}
            <span className="text-alpha-orange">Together</span>
          </h1>
          <p className="text-lg text-alpha-muted">
            Have a project in mind? We&apos;d love to hear about it. Fill out the
            form below and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <div className="lg:col-span-2">
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
