"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, Mail, Search } from "lucide-react";

const NAV = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "RECRUITMENT PROCESS", href: "/recruitment-process" },
  { label: "CAREER", href: "/career" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-zinc-800 bg-black text-zinc-100">
      {/* Top strip */}
      <div className="hidden md:flex items-center justify-between px-4 lg:px-8 py-2 text-sm bg-zinc-900">
        <div className="flex items-center gap-6">
          <a href="mailto:info@tcibd.com" className="inline-flex items-center gap-2 hover:opacity-80">
            <Mail size={16} /> info@tcibd.com
          </a>
          <span className="inline-flex items-center gap-2">
            <Phone size={16} /> Admin: +880 (2) 222271495
          </span>
        </div>
        <button aria-label="Search" className="opacity-80 hover:opacity-100">
          <Search size={18} />
        </button>
      </div>

      {/* Main bar */}
      <div className="flex items-center justify-between px-4 lg:px-8 h-16">
        <Link href="/" className="flex items-center gap-3">
          {/* TCI Logo */}
          <Image src="/tci-logo.png" alt="TCI" width={100} height={100} priority className="object-contain" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm tracking-wide hover:text-white/90 transition"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 transition"
          >
            CONTACT
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden rounded-md p-2 hover:bg-zinc-900"
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-zinc-800 bg-black">
          <nav className="flex flex-col px-4 py-3">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="py-3 text-sm tracking-wide hover:bg-zinc-900 rounded-lg px-2"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 transition"
              onClick={() => setOpen(false)}
            >
              CONTACT
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
