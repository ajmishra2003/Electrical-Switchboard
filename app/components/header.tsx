
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Zap, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Why Choose Us", href: "#why-us" },
  { name: "Service Areas", href: "#service-areas" },
  { name: "FAQs", href: "#faqs" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="#home" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#007DE3] text-white">
            <Zap size={25} fill="currentColor" />
          </div>

          <div>
            <span className="block text-xl font-extrabold tracking-tight text-[#05070C]">
              PRIME SPARK
            </span>
            <span className="block text-[10px] font-semibold tracking-[3px] text-gray-500">
              ELECTRICAL
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition hover:text-[#007DE3]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+61401421541"
            className="flex items-center gap-2 text-sm font-bold text-[#05070C]"
          >
            <Phone size={17} className="text-[#007DE3]" />
            0401 421 541
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-lg bg-[#007DE3] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0065B8]"
          >
            Get a Free Quote
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-200 p-2 text-[#05070C] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-gray-700 hover:text-[#007DE3]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="mt-5 border-t border-gray-200 pt-5">
            <a
              href="tel:+61401421541"
              className="mb-4 flex items-center gap-2 font-bold text-[#05070C]"
            >
              <Phone size={18} className="text-[#007DE3]" />
              0401 421 541
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg bg-[#007DE3] px-5 py-3 text-center font-bold text-white"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
