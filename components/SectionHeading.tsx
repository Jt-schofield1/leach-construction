import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <ScrollReveal
      className={`mb-12 md:mb-16 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {subtitle && (
        <p className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-amber mb-3">
          {subtitle}
        </p>
      )}
      <h2
        className={`font-heading text-4xl md:text-5xl lg:text-6xl tracking-wide ${
          light ? "text-charcoal" : "text-white"
        }`}
      >
        {title}
      </h2>
      <div
        className={`accent-line mt-4 ${align === "center" ? "mx-auto" : ""}`}
      />
    </ScrollReveal>
  );
}
