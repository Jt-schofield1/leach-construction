"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] flex items-center overflow-hidden"
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-[-10%] bg-[url('/images/hero-bg.jpg')] bg-cover bg-center"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30" />

      {/* Diagonal pattern overlay */}
      <div className="absolute inset-0 diagonal-lines opacity-40" />

      {/* Side decorative elements */}
      <div className="absolute right-0 top-1/4 w-1 h-32 bg-amber hidden lg:block" />
      <div className="absolute right-0 top-1/4 translate-y-36 w-1 h-16 bg-amber/40 hidden lg:block" />
      <div className="absolute left-8 bottom-32 w-16 h-16 border-l-2 border-b-2 border-amber/20 hidden lg:block" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-3xl">
          {/* Accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="accent-line-long mb-8 origin-left"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-body text-amber font-semibold uppercase tracking-[0.25em] text-sm md:text-base mb-4"
          >
            Licensed General Contractor &bull; Titusville, PA
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-heading text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white tracking-wide leading-[0.95]"
          >
            BUILDING
            <br />
            <span className="text-amber">TITUSVILLE&apos;S</span>
            <br />
            FUTURE
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="font-body text-sandstone/80 text-lg md:text-xl mt-8 max-w-xl leading-relaxed"
          >
            From custom homes to complete renovations, we bring quality
            craftsmanship and decades of experience to every project.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-2 bg-amber hover:bg-amber-light text-charcoal font-bold uppercase tracking-wider text-sm px-8 py-4 transition-all duration-300 hover:shadow-[0_4px_30px_rgba(212,160,23,0.3)]"
            >
              Get Free Estimate
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/projects"
              className="flex items-center gap-2 border-2 border-sandstone/30 hover:border-amber text-sandstone hover:text-amber font-bold uppercase tracking-wider text-sm px-8 py-4 transition-all duration-300"
            >
              View Our Work
            </Link>
          </motion.div>

          {/* Phone */}
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.5 }}
            href="tel:8146715097"
            className="inline-flex items-center gap-2 mt-8 text-sandstone/60 hover:text-amber transition-colors text-sm"
          >
            <Phone className="w-4 h-4" />
            Or call us: (814) 671-5097
          </motion.a>
        </div>
      </motion.div>

      {/* Bottom angled divider */}
      <div className="absolute -bottom-1 left-0 right-0 z-20">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 80L1440 20V80H0Z" fill="#1C1C1C" />
        </svg>
      </div>
    </section>
  );
}
