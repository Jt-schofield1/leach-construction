"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import { motion, AnimatePresence } from "motion/react";

const categories = [
  "All",
  "Kitchen",
  "Bathroom",
  "Addition",
  "Basement",
  "Roofing",
  "Concrete",
];

const projects = [
  {
    title: "Modern Kitchen Renovation",
    category: "Kitchen",
    image: "/images/project-kitchen.jpg",
    description: "Complete kitchen overhaul with custom cabinetry and quartz countertops.",
  },
  {
    title: "Luxury Master Bathroom",
    category: "Bathroom",
    image: "/images/project-bathroom.jpg",
    description: "Spa-inspired bathroom with marble tile and freestanding tub.",
  },
  {
    title: "Craftsman Home Addition",
    category: "Addition",
    image: "/images/project-addition.jpg",
    description: "Two-story addition with craftsman-style architecture.",
  },
  {
    title: "Stamped Concrete Driveway",
    category: "Concrete",
    image: "/images/project-concrete.jpg",
    description: "Decorative stamped concrete driveway with flagstone pattern.",
  },
  {
    title: "Entertainment Basement",
    category: "Basement",
    image: "/images/project-basement.jpg",
    description: "Full basement buildout with wet bar and entertainment area.",
  },
  {
    title: "Complete Roof Replacement",
    category: "Roofing",
    image: "/images/project-roofing.jpg",
    description: "Full residential roof replacement with architectural shingles.",
  },
  {
    title: "Gourmet Chef's Kitchen",
    category: "Kitchen",
    image: "/images/project-kitchen.jpg",
    description: "Professional-grade kitchen renovation with premium appliances.",
  },
  {
    title: "Guest Bathroom Remodel",
    category: "Bathroom",
    image: "/images/project-bathroom.jpg",
    description: "Modern guest bathroom with custom walk-in shower.",
  },
  {
    title: "Sunroom Addition",
    category: "Addition",
    image: "/images/project-addition.jpg",
    description: "Four-season sunroom addition with panoramic windows.",
  },
  {
    title: "Patio & Walkway",
    category: "Concrete",
    image: "/images/project-concrete.jpg",
    description: "Custom patio and walkway with decorative concrete finishing.",
  },
  {
    title: "Home Office Basement",
    category: "Basement",
    image: "/images/project-basement.jpg",
    description: "Basement conversion to modern home office and guest suite.",
  },
  {
    title: "Storm Damage Roof Repair",
    category: "Roofing",
    image: "/images/project-roofing.jpg",
    description: "Emergency roof repair and replacement following storm damage.",
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHeader
        title="OUR PROJECTS"
        subtitle="Explore our portfolio of completed work"
      />

      {/* ========== Filter + Gallery ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-body text-sm font-semibold uppercase tracking-wider px-6 py-2.5 transition-all duration-300 border ${
                    activeCategory === cat
                      ? "bg-amber text-charcoal border-amber"
                      : "bg-transparent text-sandstone/60 border-charcoal-mid hover:border-amber/40 hover:text-sandstone"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard
                    title={project.title}
                    category={project.category}
                    image={project.image}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Results count */}
          <p className="text-center text-sandstone/40 text-sm mt-10">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
