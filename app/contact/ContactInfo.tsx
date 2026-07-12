"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "support.thealphalabs@gmail.com",
    href: "mailto:support.thealphalabs@gmail.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Remote-first, Global Team",
    href: null,
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
    href: null,
  },
];

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-8"
    >
      {/* Contact Details */}
      <div className="p-6 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50">
        <h3 className="text-lg font-semibold text-alpha-ink mb-6">
          Contact Information
        </h3>
        <div className="space-y-6">
          {contactDetails.map((detail) => (
            <div key={detail.title} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-sm bg-alpha-graphite flex items-center justify-center flex-shrink-0">
                <detail.icon className="w-5 h-5 text-alpha-orange" />
              </div>
              <div>
                <p className="text-sm text-alpha-muted">{detail.title}</p>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="text-alpha-ink hover:text-alpha-orange transition-colors"
                  >
                    {detail.value}
                  </a>
                ) : (
                  <p className="text-alpha-ink">{detail.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Note */}
      <div className="p-6 rounded-sm bg-gradient-to-br from-alpha-orange/10 to-alpha-ember/5 border border-alpha-orange/20">
        <div className="flex items-start gap-4">
          <MessageCircle className="w-6 h-6 text-alpha-orange flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-alpha-ink mb-2">
              Not sure what you need?
            </h4>
            <p className="text-sm text-alpha-muted leading-relaxed">
              No problem. Send us a message describing your challenge, and
              we&apos;ll help you figure out the best approach. Sometimes a quick
              conversation is all it takes to find clarity.
            </p>
          </div>
        </div>
      </div>

      {/* Working Hours */}
      <div className="p-6 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50">
        <h3 className="text-lg font-semibold text-alpha-ink mb-4">
          Typical Response
        </h3>
        <p className="text-alpha-muted text-sm leading-relaxed">
          We typically respond to inquiries within 24 hours during business days.
          For urgent matters, please mention it in your message and we&apos;ll
          prioritize accordingly.
        </p>
      </div>
    </motion.div>
  );
}
