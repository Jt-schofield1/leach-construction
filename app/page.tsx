import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import StatsCounter from "@/components/StatsCounter";
import ProjectCard from "@/components/ProjectCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTABanner from "@/components/CTABanner";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Home,
  PlusSquare,
  Hammer,
  Bath,
  ChefHat,
  Warehouse,
  Layers,
  PaintBucket,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "NEW HOMES",
    description:
      "Custom-built homes designed to your specifications. From foundation to finishing touches, we handle every detail.",
    image: "/images/project-addition.jpg",
  },
  {
    icon: PlusSquare,
    title: "ADDITIONS",
    description:
      "Expand your living space with seamless additions that blend perfectly with your existing home's architecture.",
    image: "/images/project-addition.jpg",
  },
  {
    icon: ChefHat,
    title: "KITCHENS",
    description:
      "Complete kitchen renovations featuring modern designs, custom cabinetry, and premium countertops.",
    image: "/images/project-kitchen.jpg",
  },
  {
    icon: Bath,
    title: "BATHROOMS",
    description:
      "Transform your bathroom into a luxurious retreat with custom tile, fixtures, and modern amenities.",
    image: "/images/project-bathroom.jpg",
  },
  {
    icon: Warehouse,
    title: "BASEMENTS",
    description:
      "Turn unused basement space into functional living areas, entertainment rooms, or home offices.",
    image: "/images/project-basement.jpg",
  },
  {
    icon: Hammer,
    title: "ROOFING",
    description:
      "Professional roof installation and replacement using quality materials built to withstand Pennsylvania weather.",
    image: "/images/project-roofing.jpg",
  },
  {
    icon: Layers,
    title: "CONCRETE",
    description:
      "Driveways, patios, foundations, and decorative flatwork. Built to last with expert finishing.",
    image: "/images/project-concrete.jpg",
  },
  {
    icon: PaintBucket,
    title: "SIDING",
    description:
      "Upgrade your home's exterior with durable, beautiful siding that improves curb appeal and energy efficiency.",
    image: "/images/project-siding.jpg",
  },
];

const stats = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 2, prefix: "$", suffix: "M", label: "Insurance Coverage" },
  { value: 100, suffix: "%", label: "Licensed & Insured" },
];

const featuredProjects = [
  {
    title: "Modern Kitchen Renovation",
    category: "Kitchen Remodel",
    image: "/images/project-kitchen.jpg",
  },
  {
    title: "Two-Story Home Addition",
    category: "Additions",
    image: "/images/project-addition.jpg",
  },
  {
    title: "Luxury Bathroom Remodel",
    category: "Bathroom",
    image: "/images/project-bathroom.jpg",
  },
  {
    title: "Stamped Concrete Driveway",
    category: "Concrete Work",
    image: "/images/project-concrete.jpg",
  },
  {
    title: "Complete Basement Buildout",
    category: "Basement",
    image: "/images/project-basement.jpg",
  },
  {
    title: "New Roof Installation",
    category: "Roofing",
    image: "/images/project-roofing.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ========== Services Section ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="WHAT WE BUILD" subtitle="Our Services" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.08}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Stats Section ========== */}
      <StatsCounter stats={stats} />

      {/* ========== Featured Projects Section ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="FEATURED PROJECTS" subtitle="Our Work" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ScrollReveal key={project.title} delay={i * 0.08}>
                <ProjectCard
                  title={project.title}
                  category={project.category}
                  image={project.image}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Testimonials Section ========== */}
      <TestimonialSlider />

      {/* ========== CTA Section ========== */}
      <CTABanner />
    </>
  );
}
