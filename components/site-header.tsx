"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="flex flex-col w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">

        <div className="flex items-center justify-between px-5 py-3">

          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="SkillKwiz"
              width={300}
              height={90}
              priority
              className="h-14 md:h-20 w-auto object-contain"
            />
          </Link>
        
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none z-20"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-end gap-2 lg:gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative group py-4 px-2 lg:px-3 text-sm lg:text-base transition-all whitespace-nowrap ${pathname === link.href
                ? "text-yellow-400 font-semibold"
                : "text-white"
                }`}
            >
              <span>{link.name}</span>

              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          ))}
        </div>
    </div>

        {/* Mobile Navigation */ }
  {
    isMenuOpen && (
      <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl shadow-lg">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`relative group py-3 text-lg w-full text-center ${pathname === link.href
              ? "text-yellow-400 font-semibold"
              : "text-white"
              }`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span>{link.name}</span>

            <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
          </Link>
        ))}
      </div>
    )
  }
      </nav >
    </div >
  );
}