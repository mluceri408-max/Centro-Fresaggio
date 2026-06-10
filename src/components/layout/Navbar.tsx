"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/servizi", label: "I NOSTRI SERVIZI" },
  { href: "/chi-siamo", label: "CHI SIAMO" },
  { href: "/contatti", label: "CONTATTI" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Left: logo */}
          <Link href="/" className="flex items-center shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-white.png" alt="GIS Centro Fresaggio" className="h-12 w-auto" />
          </Link>

          {/* Center: desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-md text-xs font-bold tracking-wider transition-colors",
                  pathname === link.href
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: MyGIS + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center bg-white text-[#000f1f] text-xs font-bold text-sm tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 hover:bg-gradient-to-br hover:from-[#ea6830] hover:to-[#c94022] hover:text-white"
            >
              MyGIS
            </Link>
            <button
              className="md:hidden p-2 rounded-md text-white/70 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#000f1f] border-t border-white/10 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "block px-4 py-2 rounded-md text-sm font-bold tracking-wider uppercase transition-colors",
                  pathname === link.href
                    ? "text-white bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 px-4">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center bg-white text-[#000f1f] text-xs font-bold text-sm tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 hover:bg-gradient-to-br hover:from-[#ea6830] hover:to-[#c94022] hover:text-white"
              >
                MyGIS
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
