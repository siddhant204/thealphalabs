import { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a free 20-minute workflow review with The Alpha Labs. Bring one task your team repeats.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const isPilot = (await searchParams).topic === "pilot";
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return (
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32 bg-alpha-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-alpha-ink mb-6">
            Tell us about one task<span className="text-alpha-orange">.</span>
          </h1>
          <p className="text-lg text-alpha-muted">
            What keeps coming back to your team? In a free 20-minute review,
            we’ll trace the steps with you and suggest one change worth testing.
            {!accessKey && " Prepare a short draft here and send it from your email app to request a time."}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-3">
            <ContactForm
              key={isPilot ? "pilot" : "review"}
              isPilot={isPilot}
              accessKey={accessKey}
            />
          </div>
          <div className="min-w-0 lg:col-span-2">
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
