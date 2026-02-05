"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote:
      "Leach Construction transformed our outdated kitchen into a modern masterpiece. Ken and his team were professional, on time, and the quality of work exceeded our expectations.",
    name: "Sarah M.",
    project: "Kitchen Remodel",
    location: "Titusville, PA",
  },
  {
    quote:
      "We hired them for a home addition and couldn't be happier with the results. They handled everything from permits to final walkthrough. True professionals who take pride in their work.",
    name: "Robert & Linda T.",
    project: "Home Addition",
    location: "Titusville, PA",
  },
  {
    quote:
      "After a storm damaged our roof, Leach Construction responded quickly with their emergency service. They had us patched up the same day and replaced the entire roof within a week.",
    name: "James P.",
    project: "Roof Replacement",
    location: "Meadville, PA",
  },
  {
    quote:
      "From the initial consultation to project completion, the entire process was smooth and transparent. Ken keeps you informed every step of the way. Highly recommend for any construction project.",
    name: "Michelle D.",
    project: "Basement Renovation",
    location: "Titusville, PA",
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-20 md:py-28 bg-charcoal relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-12 left-12 w-24 h-24 border border-amber/10 hidden lg:block" />
      <div className="absolute bottom-12 right-12 w-24 h-24 border border-amber/10 hidden lg:block" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <Quote className="w-12 h-12 text-amber/30 mx-auto mb-8" />
        </ScrollReveal>

        <div className="relative min-h-[250px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <p className="font-body text-xl md:text-2xl text-sandstone/90 leading-relaxed italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div className="mt-8">
                <p className="font-heading text-xl text-amber tracking-wider">
                  {testimonials[current].name}
                </p>
                <p className="text-sandstone/50 text-sm mt-1">
                  {testimonials[current].project} &bull;{" "}
                  {testimonials[current].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="text-sandstone/40 hover:text-amber transition-colors p-2"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-amber w-8"
                    : "bg-sandstone/20 hover:bg-sandstone/40 w-2"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="text-sandstone/40 hover:text-amber transition-colors p-2"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
