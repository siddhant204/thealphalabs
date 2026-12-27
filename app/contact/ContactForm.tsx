"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const services = [
  "Full-Stack Development",
  "CRM & Automation",
  "AI/ML Solutions",
  "Tech Consulting",
  "Other",
];

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };
  const draft = `Hi The Alpha Labs,\n\nI’d like a free project review.\n\n${formData.service || "Project review"}\n${formData.message}\n\n${formData.name}\n${formData.email}\n${formData.company}`;
  const emailUrl = `mailto:support.thealphalabs@gmail.com?subject=${encodeURIComponent("Free project review")}&body=${encodeURIComponent(draft)}`;

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 rounded-sm bg-alpha-charcoal border border-alpha-graphite text-center"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-alpha-orange/20 flex items-center justify-center mb-6">
          <CheckCircle className="w-8 h-8 text-alpha-orange" />
        </div>
        <h3 className="text-2xl font-semibold text-alpha-ink mb-3">
          Your project brief is ready.
        </h3>
        <p className="text-alpha-muted mb-6">
          Review your brief and send it from your email app.
        </p>
        <pre className="text-left whitespace-pre-wrap break-words bg-white border border-alpha-graphite p-4 rounded-lg mb-5">
          {draft}
        </pre>
        <a className="studio-button primary" href={emailUrl}>
          Open email app
        </a>
        <Button
          onClick={() => {
            setIsSubmitted(false);
          }}
          variant="ghost"
        >
          Edit details
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Name & Email */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-alpha-ink mb-2"
          >
            Name <span className="text-alpha-orange">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm bg-alpha-charcoal border border-alpha-graphite text-alpha-ink placeholder:text-alpha-muted focus:outline-none focus:border-alpha-orange transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-alpha-ink mb-2"
          >
            Email <span className="text-alpha-orange">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm bg-alpha-charcoal border border-alpha-graphite text-alpha-ink placeholder:text-alpha-muted focus:outline-none focus:border-alpha-orange transition-colors"
            placeholder="john@company.com"
          />
        </div>
      </div>

      {/* Company & Service */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-alpha-ink mb-2"
          >
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm bg-alpha-charcoal border border-alpha-graphite text-alpha-ink placeholder:text-alpha-muted focus:outline-none focus:border-alpha-orange transition-colors"
            placeholder="Acme Inc."
          />
        </div>
        <div>
          <label
            htmlFor="service"
            className="block text-sm font-medium text-alpha-ink mb-2"
          >
            Service Interest
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm bg-alpha-charcoal border border-alpha-graphite text-alpha-ink focus:outline-none focus:border-alpha-orange transition-colors appearance-none cursor-pointer"
          >
            <option value="">Select a service...</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-alpha-ink mb-2"
        >
          Message <span className="text-alpha-orange">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-sm bg-alpha-charcoal border border-alpha-graphite text-alpha-ink placeholder:text-alpha-muted focus:outline-none focus:border-alpha-orange transition-colors resize-none"
          placeholder="Tell us about your project, goals, and timeline..."
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full sm:w-auto"
      >
        Prepare email draft <Send className="w-5 h-5" />
      </Button>
      <p className="text-sm text-alpha-muted">
        Your draft stays on this device until you send it from your email app.
      </p>
    </motion.form>
  );
}
