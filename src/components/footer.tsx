"use client";
import Link from "next/link";
import { Facebook, Linkedin, Youtube } from "lucide-react";

const regionalLinks = [
  { label: "Overseas Recruitment from Bangladesh", href: "/regional/overseas-recruitment" },
  { label: "Recruitment Agency in Dhaka", href: "/regional/dhaka-recruitment" },
  { label: "Skilled Workers from Bangladesh", href: "/regional/skilled-workers" },
  { label: "Manpower from Bangladesh", href: "/regional/manpower" },
  { label: "Jobs for Bangladeshis in Gulf Countries", href: "/regional/gulf-jobs" },
];

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Leadership", href: "/leadership" },
  { label: "Careers", href: "/career" },
  { label: "News & Article", href: "/news" },
  { label: "Industries", href: "/industries" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-300 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="mb-4">
              <img src="/tci-logo.png" alt="TCI" className="h-30 w-30 object-contain" />
            </div>
            <p className="text-sm leading-6 text-zinc-400">
              Trade Care International (TCI) is a trusted overseas recruitment agency in Bangladesh,
              helping global companies hire skilled manpower across various industries for over 21 years.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                aria-label="Facebook"
                href="https://facebook.com/"
                target="_blank"
                className="rounded-full border border-zinc-700 p-2 hover:bg-white hover:text-black transition"
              >
                <Facebook size={16} />
              </a>
              <a
                aria-label="LinkedIn"
                href="https://linkedin.com/"
                target="_blank"
                className="rounded-full border border-zinc-700 p-2 hover:bg-white hover:text-black transition"
              >
                <Linkedin size={16} />
              </a>
              <a
                aria-label="YouTube"
                href="https://youtube.com/"
                target="_blank"
                className="rounded-full border border-zinc-700 p-2 hover:bg-white hover:text-black transition"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Regional Recruitment */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-4">Regional Recruitment</h4>
            <ul className="space-y-2">
              {regionalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-zinc-400 hover:text-zinc-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-zinc-400 hover:text-zinc-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-zinc-400 mb-4">
              Subscribe to our Newsletter & Event updates.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const email = String(fd.get("email") || "");
                // TODO: handle submit
                alert(`Thanks! We’ll keep you posted at ${email}`);
              }}
              className="space-y-3"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="Email"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-3 text-sm outline-none focus:border-zinc-500"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-zinc-200 px-4 py-3 text-sm font-semibold text-black hover:bg-white transition"
              >
                SIGN UP NEWSLETTER
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>Copyright © {new Date().getFullYear()} TCI, All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-zinc-300">Term of use</Link>
            <span className="text-zinc-600">|</span>
            <Link href="/privacy" className="hover:text-zinc-300">Privacy policy</Link>
            <span className="text-zinc-600">|</span>
            <Link href="/cookies" className="hover:text-zinc-300">Cookie policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
