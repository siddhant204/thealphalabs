import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for The Alpha Labs website and services.",
};

export default function PrivacyPage() {
  return (
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32 bg-alpha-black min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-alpha-ink mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none">
          <p className="text-alpha-muted mb-6">
            Last updated 2 January 2027
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Information We Collect
          </h2>
          <p className="text-alpha-muted mb-4">
            We collect information you provide directly to us, such as when you
            fill out a contact form, subscribe to our newsletter, or communicate
            with us via email.
          </p>
          <p className="text-alpha-muted mb-4">
            When you submit a workflow review request directly on this site,
            Web3Forms processes and stores the details you enter and forwards
            them to our inbox. It may also record your IP address, browser
            information, submission time and referring page. If you choose
            to prepare an email draft instead, the draft stays on your device
            until you send it through your email app.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            How We Use Your Information
          </h2>
          <p className="text-alpha-muted mb-4">
            We use the information we collect to respond to your inquiries,
            provide our services, send you updates and marketing communications
            (with your consent), and improve our website and services.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Data Security
          </h2>
          <p className="text-alpha-muted mb-4">
            We implement appropriate security measures to protect your personal
            information against unauthorized access, alteration, disclosure, or
            destruction.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Contact Us
          </h2>
          <p className="text-alpha-muted mb-4">
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
            <a
              href="mailto:support.thealphalabs@gmail.com"
              className="text-alpha-orange hover:text-alpha-flame"
            >
              support.thealphalabs@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
