import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for The Alpha Labs website and services.",
};

export default function TermsPage() {
  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-alpha-black min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-alpha-ink mb-8">Terms of Service</h1>
        
        <div className="prose prose-invert max-w-none">
          <p className="text-alpha-muted mb-6">
            Last updated: December 2024
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Agreement to Terms
          </h2>
          <p className="text-alpha-muted mb-4">
            By accessing or using our website and services, you agree to be bound
            by these Terms of Service. If you disagree with any part of these
            terms, you may not access our services.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Services
          </h2>
          <p className="text-alpha-muted mb-4">
            The Alpha Labs provides software development, automation, AI
            solutions, and consulting services. Specific terms for individual
            projects are outlined in separate agreements.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Intellectual Property
          </h2>
          <p className="text-alpha-muted mb-4">
            Unless otherwise specified in a project agreement, The Alpha Labs
            retains ownership of all proprietary tools, frameworks, and
            methodologies used in service delivery.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Limitation of Liability
          </h2>
          <p className="text-alpha-muted mb-4">
            The Alpha Labs shall not be liable for any indirect, incidental,
            special, consequential, or punitive damages resulting from your use
            of our services.
          </p>

          <h2 className="text-2xl font-semibold text-alpha-ink mt-8 mb-4">
            Contact Us
          </h2>
          <p className="text-alpha-muted mb-4">
            If you have any questions about these Terms, please contact us at{" "}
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
