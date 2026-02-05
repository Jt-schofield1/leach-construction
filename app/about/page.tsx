import { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import {
  Shield,
  Award,
  Users,
  Heart,
  HardHat,
  CheckCircle,
  Clock,
  Home,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Leach Construction | Titusville, PA",
  description:
    "Learn about Leach Construction — a licensed and insured general contractor serving Titusville, PA. Owned by Ken R. Leach, specializing in residential and commercial construction.",
};

const credentials = [
  {
    icon: Award,
    title: "PA License #PA025981",
    description: "Active Pennsylvania General Contractor license verified by the state.",
  },
  {
    icon: Shield,
    title: "$2 Million Insured",
    description: "Fully insured through Erie Insurance for your complete protection and peace of mind.",
  },
  {
    icon: CheckCircle,
    title: "92 BuildZoom Score",
    description: "Ranked in the top 32% of over 125,000 Pennsylvania licensed contractors.",
  },
  {
    icon: Clock,
    title: "Emergency Service",
    description: "Available for urgent construction and repair needs when you need us most.",
  },
];

const values = [
  {
    icon: HardHat,
    title: "QUALITY",
    description:
      "Every project is built to the highest standards. We never cut corners and use only premium materials that stand the test of time.",
  },
  {
    icon: Users,
    title: "INTEGRITY",
    description:
      "Transparent pricing, honest timelines, and clear communication throughout every phase of your project.",
  },
  {
    icon: Shield,
    title: "SAFETY",
    description:
      "A safe worksite is a productive worksite. We maintain strict safety protocols to protect our crew and your property.",
  },
  {
    icon: Heart,
    title: "COMMUNITY",
    description:
      "As a locally-owned Titusville business, we take pride in building and improving the community we call home.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="ABOUT US"
        subtitle="Built on trust, driven by craftsmanship"
      />

      {/* ========== Company Story ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Side */}
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/3] bg-charcoal-light overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage: "url('/images/hero-bg.jpg')",
                    }}
                  />
                </div>
                {/* Decorative offset border */}
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-amber/20 -z-10" />
                {/* Stats badge */}
                <div className="absolute -bottom-6 -left-6 bg-amber p-6 hidden md:block">
                  <p className="font-heading text-4xl text-charcoal">15+</p>
                  <p className="text-charcoal/70 text-sm font-semibold uppercase tracking-wider">
                    Years
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Content Side */}
            <ScrollReveal direction="right">
              <p className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-amber mb-3">
                Our Story
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-white tracking-wide mb-6">
                BUILT ON HARD WORK & HONEST VALUES
              </h2>
              <div className="accent-line mb-8" />
              <div className="space-y-4 text-sandstone/70 leading-relaxed">
                <p>
                  Leach Construction was founded by Ken R. Leach with a simple
                  vision: to provide Titusville and surrounding Crawford County
                  communities with exceptional construction services built on
                  trust, quality, and hard work.
                </p>
                <p>
                  Located at 42728 Kerrmill Road in Titusville, PA, we&apos;ve
                  grown from a small local operation into one of the region&apos;s
                  most trusted general contractors. Our Pennsylvania General
                  Contractor license (PA025981) and $2 million insurance coverage
                  reflect our commitment to professionalism and accountability.
                </p>
                <p>
                  Whether it&apos;s a kitchen renovation, a new home build, or
                  emergency roof repair, every project receives the same level of
                  dedication and attention to detail. We treat every home as if
                  it were our own — because that&apos;s the Leach Construction way.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========== Owner Section ========== */}
      <section className="py-20 md:py-28 bg-charcoal-light relative overflow-hidden">
        <div className="absolute inset-0 diagonal-lines" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <ScrollReveal>
              <p className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-amber mb-3">
                Meet The Owner
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-white tracking-wide mb-6">
                KEN R. LEACH
              </h2>
              <div className="accent-line mb-8" />
              <div className="space-y-4 text-sandstone/70 leading-relaxed">
                <p>
                  Ken Leach is the owner and operator of Leach Construction.
                  With deep roots in the Titusville community and a passion for
                  building, Ken brings hands-on expertise and personal
                  accountability to every project.
                </p>
                <p>
                  Ken oversees every job from start to finish, ensuring that
                  the work meets his exacting standards. His approach is simple:
                  do the job right the first time, communicate openly with
                  clients, and never compromise on quality.
                </p>
                <p>
                  From residential remodels to commercial buildouts, Ken and
                  his experienced crew have the skills and knowledge to
                  handle projects of any size. His dedication to the craft and
                  the community has earned Leach Construction a reputation as
                  one of the most reliable contractors in the region.
                </p>
              </div>
            </ScrollReveal>

            {/* Image placeholder */}
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="aspect-square bg-charcoal overflow-hidden flex items-center justify-center">
                  <div className="text-center">
                    <HardHat className="w-20 h-20 text-amber/30 mx-auto mb-4" />
                    <p className="font-heading text-3xl text-white/20 tracking-wider">
                      KEN LEACH
                    </p>
                    <p className="text-sandstone/30 text-sm mt-2">
                      Owner & Operator
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-amber/20 -z-10" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========== Credentials ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="OUR CREDENTIALS"
            subtitle="Licensed & Insured"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((cred, i) => (
              <ScrollReveal key={cred.title} delay={i * 0.1}>
                <div className="bg-charcoal-light border border-charcoal-mid p-8 text-center group hover:border-amber/30 transition-all duration-500 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-amber/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-amber/20 transition-colors">
                    <cred.icon className="w-7 h-7 text-amber" />
                  </div>
                  <h3 className="font-heading text-xl text-white tracking-wider mb-3">
                    {cred.title}
                  </h3>
                  <p className="text-sandstone/60 text-sm leading-relaxed">
                    {cred.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Core Values ========== */}
      <section className="py-20 md:py-28 bg-charcoal-light relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="WHAT WE STAND FOR"
            subtitle="Core Values"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-amber flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <value.icon className="w-7 h-7 text-charcoal" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl text-white tracking-wider mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sandstone/60 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Service Area ========== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <Home className="w-10 h-10 text-amber mx-auto mb-6" />
            <h2 className="font-heading text-4xl md:text-5xl text-white tracking-wide mb-4">
              SERVING TITUSVILLE & BEYOND
            </h2>
            <div className="accent-line mx-auto mb-8" />
            <p className="text-sandstone/70 max-w-2xl mx-auto leading-relaxed">
              Based at 42728 Kerrmill Road in Titusville, PA, we proudly serve
              homeowners and businesses throughout Crawford County and the
              surrounding northwestern Pennsylvania region. From Meadville to
              Oil City, we&apos;re your local construction partner.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
