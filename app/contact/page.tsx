import { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  Shield,
  Award,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Leach Construction | Titusville, PA",
  description:
    "Get in touch with Leach Construction for a free estimate. Call (814) 671-5097 or fill out our contact form. Serving Titusville, PA and surrounding areas.",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(814) 671-5097",
    href: "tel:8146715097",
    description: "Call us for a free estimate",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "42728 Kerrmill Road\nTitusville, PA 16354",
    description: "Located in Crawford County",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Fri: 8:00 AM – 6:00 PM\nSat – Sun: Closed",
    description: "Emergency service available",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@leachconstruction.com",
    href: "mailto:info@leachconstruction.com",
    description: "We respond within 24 hours",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="CONTACT US"
        subtitle="Let's start building your vision"
      />

      {/* ========== Contact Content ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form - Takes 3 columns */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <p className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-amber mb-3">
                  Get A Free Estimate
                </p>
                <h2 className="font-heading text-4xl md:text-5xl text-white tracking-wide mb-2">
                  SEND US A MESSAGE
                </h2>
                <div className="accent-line mb-8" />
                <p className="text-sandstone/60 mb-8 leading-relaxed">
                  Tell us about your project and we&apos;ll get back to you
                  within 24 hours with a free estimate. No project is too big or
                  too small.
                </p>
                <ContactForm />
              </ScrollReveal>
            </div>

            {/* Contact Info Sidebar - Takes 2 columns */}
            <div className="lg:col-span-2">
              <ScrollReveal direction="right">
                <div className="bg-charcoal-light border border-charcoal-mid p-8 md:p-10 space-y-8">
                  <div>
                    <h3 className="font-heading text-2xl text-white tracking-wider mb-6">
                      GET IN TOUCH
                    </h3>
                    <div className="accent-line mb-8" />
                  </div>

                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex gap-4 group">
                      <div className="w-10 h-10 bg-amber/10 flex items-center justify-center flex-shrink-0 group-hover:bg-amber/20 transition-colors">
                        <info.icon className="w-5 h-5 text-amber" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-amber mb-1">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-sandstone text-sm whitespace-pre-line hover:text-amber transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sandstone text-sm whitespace-pre-line">
                            {info.value}
                          </p>
                        )}
                        <p className="text-sandstone/40 text-xs mt-1">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Credentials */}
                  <div className="border-t border-charcoal-mid pt-8 space-y-4">
                    <div className="flex items-center gap-3 text-sandstone/60 text-sm">
                      <Award className="w-5 h-5 text-amber flex-shrink-0" />
                      <span>PA License #PA025981 — Active</span>
                    </div>
                    <div className="flex items-center gap-3 text-sandstone/60 text-sm">
                      <Shield className="w-5 h-5 text-amber flex-shrink-0" />
                      <span>Insured up to $2,000,000 (Erie Insurance)</span>
                    </div>
                    <div className="flex items-center gap-3 text-sandstone/60 text-sm">
                      <AlertTriangle className="w-5 h-5 text-amber flex-shrink-0" />
                      <span>Emergency service available</span>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-6 aspect-[16/9] bg-charcoal-light border border-charcoal-mid overflow-hidden relative">
                  <div className="absolute inset-0 blueprint-grid" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-amber/40 mx-auto mb-3" />
                      <p className="text-sandstone/40 text-sm font-semibold uppercase tracking-wider">
                        42728 Kerrmill Road
                      </p>
                      <p className="text-sandstone/30 text-xs mt-1">
                        Titusville, PA 16354
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
