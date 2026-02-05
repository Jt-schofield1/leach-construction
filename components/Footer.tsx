import Link from "next/link";
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  HardHat,
  Shield,
  Award,
} from "lucide-react";

const services = [
  "Home Remodeling",
  "Additions",
  "New Homes",
  "Kitchens",
  "Bathrooms",
  "Basements",
  "Roofing",
  "Siding",
  "Concrete Work",
  "Garages",
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-light border-t border-charcoal-mid">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <HardHat className="w-7 h-7 text-amber" />
              <span className="font-heading text-2xl text-white tracking-wider">
                LEACH <span className="text-amber">CONSTRUCTION</span>
              </span>
            </div>
            <p className="text-sandstone/70 text-sm leading-relaxed mb-6">
              Licensed and insured general contractor serving Titusville, PA and
              surrounding areas. Quality craftsmanship for residential and
              commercial projects since day one.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs text-sandstone/60">
                <Shield className="w-4 h-4 text-amber flex-shrink-0" />
                <span>$2M Insured</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-sandstone/60">
                <Award className="w-4 h-4 text-amber flex-shrink-0" />
                <span>PA Licensed</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xl text-white tracking-wider mb-6">
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sandstone/70 text-sm hover:text-amber transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-xl text-white tracking-wider mb-6">
              OUR SERVICES
            </h3>
            <ul className="space-y-3">
              {services.slice(0, 7).map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sandstone/70 text-sm hover:text-amber transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-xl text-white tracking-wider mb-6">
              CONTACT US
            </h3>
            <div className="space-y-4">
              <a
                href="tel:8146715097"
                className="flex items-start gap-3 text-sandstone/70 text-sm hover:text-amber transition-colors"
              >
                <Phone className="w-4 h-4 mt-0.5 text-amber flex-shrink-0" />
                (814) 671-5097
              </a>
              <div className="flex items-start gap-3 text-sandstone/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-amber flex-shrink-0" />
                <span>
                  42728 Kerrmill Road
                  <br />
                  Titusville, PA 16354
                </span>
              </div>
              <div className="flex items-start gap-3 text-sandstone/70 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-amber flex-shrink-0" />
                <span>
                  Mon – Fri: 8:00 AM – 6:00 PM
                  <br />
                  Sat – Sun: Closed
                </span>
              </div>
              <div className="flex items-start gap-3 text-sandstone/70 text-sm">
                <Mail className="w-4 h-4 mt-0.5 text-amber flex-shrink-0" />
                <span>info@leachconstruction.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sandstone/50 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Leach Construction. All rights
            reserved. PA License #PA025981
          </p>
          <p className="text-sandstone/50 text-xs">
            Serving Titusville, PA &amp; surrounding Crawford County communities
          </p>
        </div>
      </div>
    </footer>
  );
}
