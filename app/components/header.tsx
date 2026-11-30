
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Why Choose Us", href: "#why-us" },
  { name: "Service Areas", href: "#service-areas" },
  { name: "FAQs", href: "#faqs" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#05070C] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6">

        {/* LOGO */}
        <a
          href="#home"
          className="relative flex shrink-0 items-center"
          onClick={() => setMenuOpen(false)}
          aria-label="Prime Spark Electrical Home"
        >
          <Image
            src="/images/logo.png"
            alt="Prime Spark Electrical"
            width={220}
            height={75}
            priority
            className="h-14 w-auto object-contain sm:h-16"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-white transition hover:text-[#007DE3]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+61401421541"
            className="flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#007DE3]"
          >
            <Phone size={18} className="text-[#007DE3]" />
            0401 421 541
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#007DE3] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0065B8]"
          >
            Get a Free Quote
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-200 p-2 text-[#05070C] transition hover:border-[#007DE3] hover:text-[#007DE3] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-gray-100 py-3 text-sm font-semibold text-[#05070C] transition hover:text-[#007DE3]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <a
            href="tel:+61401421541"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-[#007DE3] px-5 py-3 font-bold text-[#007DE3]"
          >
            <Phone size={18} />
            0401 421 541
          </a>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#007DE3] px-5 py-3 font-bold text-white transition hover:bg-[#0065B8]"
          >
            Get a Free Quote
            <ArrowUpRight size={17} />
          </a>
        </div>
      )}
    </header>
  );
}
