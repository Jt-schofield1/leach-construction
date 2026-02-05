import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function CTABanner() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Angled amber background */}
      <div className="absolute inset-0 bg-amber" />
      <div className="absolute inset-0 diagonal-lines opacity-20" />

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-charcoal/20 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-charcoal/20 hidden md:block" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-charcoal tracking-wider">
            READY TO BUILD?
          </h2>
          <p className="font-body text-charcoal/70 text-lg mt-4 max-w-2xl mx-auto">
            Let&apos;s discuss your next project. Get a free estimate from
            Titusville&apos;s trusted general contractor.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link
              href="/contact"
              className="group flex items-center gap-2 bg-charcoal hover:bg-charcoal-light text-amber font-bold uppercase tracking-wider text-sm px-8 py-4 transition-all duration-300"
            >
              Get Free Estimate
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:8146715097"
              className="flex items-center gap-2 border-2 border-charcoal/30 hover:border-charcoal text-charcoal font-bold uppercase tracking-wider text-sm px-8 py-4 transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              (814) 671-5097
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
