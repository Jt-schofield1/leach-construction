import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  image,
}: ServiceCardProps) {
  return (
    <div className="group relative bg-charcoal-light border border-charcoal-mid overflow-hidden transition-all duration-500 hover:border-amber/30 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
      {/* Image / gradient top area */}
      <div className="relative h-48 overflow-hidden">
        {image ? (
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${image})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal-mid to-charcoal diagonal-lines" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-light via-charcoal-light/50 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <div className="w-12 h-12 bg-amber flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <Icon className="w-6 h-6 text-charcoal" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-2xl text-white tracking-wider mb-3">
          {title}
        </h3>
        <p className="text-sandstone/60 text-sm leading-relaxed mb-4">
          {description}
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center text-amber text-sm font-semibold uppercase tracking-wider hover:text-amber-light transition-colors"
        >
          Request Quote
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1 inline-block">
            &rarr;
          </span>
        </Link>
      </div>

      {/* Bottom hover accent */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
}
