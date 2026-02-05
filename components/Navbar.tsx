"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, HardHat } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <HardHat className="w-8 h-8 text-amber transition-transform duration-300 group-hover:rotate-12" />
            <div className="flex items-baseline">
              <span className="font-heading text-2xl md:text-3xl text-white tracking-wider">
                LEACH
              </span>
              <span className="font-heading text-2xl md:text-3xl text-amber tracking-wider ml-2">
                CONSTRUCTION
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-body text-sm font-semibold uppercase tracking-[0.15em] transition-colors duration-300 hover:text-amber ${
                  pathname === link.href ? "text-amber" : "text-sandstone/80"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber" />
                )}
              </Link>
            ))}
            <a
              href="tel:8146715097"
              className="flex items-center gap-2 bg-amber hover:bg-amber-light text-charcoal font-bold text-sm uppercase tracking-wider px-5 py-2.5 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(212,160,23,0.3)]"
            >
              <Phone className="w-4 h-4" />
              (814) 671-5097
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-sandstone p-2 z-50 relative"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-heading text-4xl tracking-widest transition-colors ${
                    pathname === link.href
                      ? "text-amber"
                      : "text-sandstone hover:text-amber"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              href="tel:8146715097"
              className="flex items-center gap-3 bg-amber text-charcoal font-bold text-lg uppercase tracking-wider px-8 py-4 mt-4"
            >
              <Phone className="w-5 h-5" />
              (814) 671-5097
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
