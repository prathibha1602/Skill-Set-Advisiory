"use client";

import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#ddd8ce]/70 bg-[#f8f5ef]/90 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-[78px] items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173f35] text-lg font-bold text-white">
              S
            </div>

            <div>
              <div className="text-[17px] font-bold tracking-wide text-[#173f35]">
                SKILL SET
              </div>
              <div className="-mt-1 text-[10px] font-medium tracking-[0.25em] text-[#6f8f83]">
                ADVISORY
              </div>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            <a
              href="#"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              About
            </a>

            <button className="flex items-center gap-1 text-sm font-medium text-[#26322f] hover:text-[#173f35]">
              Services
              <ChevronDown size={15} />
            </button>

            <a
              href="#process"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              How It Works
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              Contact
            </a>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/auth/login"
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#173f35] hover:bg-[#173f35]/5"
            >
              Login
            </a>

            <a
              href="#appointment"
              className="rounded-full bg-[#173f35] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#102f28]"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile menu */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-[#173f35] lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="border-t border-[#ddd8ce] py-5 lg:hidden">
            <nav className="flex flex-col gap-4">
              <a href="#" onClick={() => setOpen(false)}>
                Home
              </a>

              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>

              <a href="#services" onClick={() => setOpen(false)}>
                Services
              </a>

              <a href="#process" onClick={() => setOpen(false)}>
                How It Works
              </a>

              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>

              <a
                href="/auth/login"
                className="mt-2 rounded-full bg-[#173f35] px-5 py-3 text-center font-semibold text-white"
              >
                Login
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}