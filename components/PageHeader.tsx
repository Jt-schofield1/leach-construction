"use client";

import { motion } from "motion/react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative h-[40vh] min-h-[320px] flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
      <div className="absolute inset-0 diagonal-lines" />
      <div className="absolute inset-0 blueprint-grid" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />

      {/* Top accent bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-amber" />

      {/* Decorative corner elements */}
      <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-amber/30 hidden md:block" />
      <div className="absolute bottom-12 right-6 w-16 h-16 border-r-2 border-b-2 border-amber/30 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl text-white tracking-wider"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="font-body text-lg text-sandstone/70 mt-4 tracking-wide"
          >
            {subtitle}
          </motion.p>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="accent-line mx-auto mt-6 origin-center"
        />
      </div>

      {/* Bottom angled divider */}
      <div className="absolute -bottom-1 left-0 right-0 z-20">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 60L1440 15V60H0Z" fill="#1C1C1C" />
        </svg>
      </div>
    </section>
  );
}
