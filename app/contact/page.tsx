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
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32 bg-alpha-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-alpha-ink mb-6">
            Get a free project review<span className="text-alpha-orange">.</span>
          </h1>
          <p className="text-lg text-alpha-muted">
            Tell us what you would like to build or improve. Prepare a brief for an initial conversation.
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
