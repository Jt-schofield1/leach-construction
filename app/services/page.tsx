import { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import Link from "next/link";
import {
  Home,
  PlusSquare,
  Hammer,
  Bath,
  ChefHat,
  Warehouse,
  Layers,
  PaintBucket,
  Building,
  Wrench,
  AlertTriangle,
  Phone,
  ArrowRight,
} from "lucide-react";
import { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Leach Construction | Titusville, PA",
  description:
    "Explore Leach Construction's full range of services: home remodeling, additions, new homes, kitchens, bathrooms, basements, roofing, siding, concrete work, and more in Titusville, PA.",
};

interface ServiceDetail {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  image?: string;
}

const services: ServiceDetail[] = [
  {
    icon: Home,
    title: "NEW HOME CONSTRUCTION",
    description:
      "Build your dream home from the ground up. We work with you from initial design concepts through final walkthrough, managing every aspect of the build process.",
    features: [
      "Custom floor plan design assistance",
      "Foundation to finish construction",
      "Energy-efficient building practices",
      "Full permit management",
    ],
    image: "/images/project-addition.jpg",
  },
  {
    icon: PlusSquare,
    title: "HOME ADDITIONS",
    description:
      "Need more space? Our addition services seamlessly expand your home while maintaining architectural consistency with your existing structure.",
    features: [
      "Second-story additions",
      "Room extensions & bump-outs",
      "Sunroom & four-season rooms",
      "In-law suites & accessory dwellings",
    ],
    image: "/images/project-addition.jpg",
  },
  {
    icon: ChefHat,
    title: "KITCHEN REMODELING",
    description:
      "Transform the heart of your home with a complete kitchen renovation. From layout changes to custom cabinetry and premium countertops.",
    features: [
      "Custom cabinetry & countertops",
      "Island & layout redesign",
      "Appliance installation",
      "Lighting & electrical upgrades",
    ],
    image: "/images/project-kitchen.jpg",
  },
  {
    icon: Bath,
    title: "BATHROOM REMODELING",
    description:
      "Create a luxurious retreat with our bathroom renovation services. From spa-like showers to custom vanities and heated floors.",
    features: [
      "Walk-in shower conversions",
      "Custom tile & stonework",
      "Vanity & fixture upgrades",
      "Accessibility modifications",
    ],
    image: "/images/project-bathroom.jpg",
  },
  {
    icon: Warehouse,
    title: "BASEMENT RENOVATIONS",
    description:
      "Unlock your home's hidden potential by transforming your basement into functional, beautiful living space.",
    features: [
      "Full basement finishing",
      "Wet bar & entertainment areas",
      "Home office & guest suites",
      "Waterproofing & moisture control",
    ],
    image: "/images/project-basement.jpg",
  },
  {
    icon: Hammer,
    title: "ROOFING",
    description:
      "Protect your home with professional roofing services. From repairs to full replacements, we use quality materials built for Pennsylvania weather.",
    features: [
      "Asphalt shingle installation",
      "Roof repair & leak fixes",
      "Storm damage restoration",
      "Gutter installation & repair",
    ],
    image: "/images/project-roofing.jpg",
  },
  {
    icon: Layers,
    title: "CONCRETE FLAT WORK",
    description:
      "Durable, expertly finished concrete for driveways, patios, sidewalks, and foundations. Decorative stamping and staining available.",
    features: [
      "Driveways & parking pads",
      "Patios & walkways",
      "Stamped & decorative concrete",
      "Foundation work",
    ],
    image: "/images/project-concrete.jpg",
  },
  {
    icon: PaintBucket,
    title: "SIDING",
    description:
      "Upgrade your home's exterior protection and curb appeal with professional siding installation in a variety of materials and styles.",
    features: [
      "Vinyl & fiber cement siding",
      "Wood & engineered wood options",
      "Soffit & fascia replacement",
      "Full exterior makeovers",
    ],
    image: "/images/project-siding.jpg",
  },
  {
    icon: Building,
    title: "GARAGE CONSTRUCTION",
    description:
      "Custom garage builds from detached workshops to attached multi-car garages. Designed to complement your home and meet your storage needs.",
    features: [
      "Attached & detached garages",
      "Multi-car & oversized builds",
      "Workshop & storage spaces",
      "Concrete floor & electrical",
    ],
    image: "/images/project-garage.jpg",
  },
  {
    icon: Wrench,
    title: "GENERAL REMODELING",
    description:
      "From small repairs to whole-home renovations, our experienced team handles all aspects of residential and commercial remodeling.",
    features: [
      "Whole-home renovations",
      "Commercial buildouts",
      "Structural modifications",
      "Interior & exterior updates",
    ],
    image: "/images/project-remodel.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="OUR SERVICES"
        subtitle="Comprehensive construction & remodeling solutions"
      />

      {/* ========== Services Grid ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={0.1}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    i % 2 === 1 ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Image Side */}
                  <div
                    className={`relative ${
                      i % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="aspect-[16/10] bg-charcoal-light overflow-hidden">
                      {service.image ? (
                        <div
                          className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
                          style={{
                            backgroundImage: `url(${service.image})`,
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-charcoal-mid to-charcoal diagonal-lines flex items-center justify-center">
                          <service.icon className="w-20 h-20 text-amber/20" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-amber flex items-center justify-center">
                        <service.icon className="w-6 h-6 text-charcoal" />
                      </div>
                      <h3 className="font-heading text-3xl md:text-4xl text-white tracking-wider">
                        {service.title}
                      </h3>
                    </div>
                    <div className="accent-line mb-6" />
                    <p className="text-sandstone/70 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-3 text-sandstone/60 text-sm"
                        >
                          <div className="w-1.5 h-1.5 bg-amber flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-2 text-amber font-semibold uppercase tracking-wider text-sm hover:text-amber-light transition-colors"
                    >
                      Request a Quote
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Divider */}
                {i < services.length - 1 && (
                  <div className="border-b border-charcoal-mid mt-16" />
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Emergency Service Banner ========== */}
      <section className="py-16 bg-rust relative overflow-hidden">
        <div className="absolute inset-0 diagonal-lines opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <AlertTriangle className="w-10 h-10 text-white mx-auto mb-4" />
            <h2 className="font-heading text-4xl md:text-5xl text-white tracking-wider mb-3">
              EMERGENCY SERVICE AVAILABLE
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              Storm damage? Burst pipe? We offer emergency construction and
              repair services to protect your home when it matters most.
            </p>
            <a
              href="tel:8146715097"
              className="inline-flex items-center gap-2 bg-white text-rust font-bold uppercase tracking-wider text-sm px-8 py-4 hover:bg-sandstone transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Now: (814) 671-5097
            </a>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
