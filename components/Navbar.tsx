"use client";

import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { serviceCategories, services } from "@/data/services";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#ddd8ce]/70 bg-[#f8f5ef]/90 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-[78px] items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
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
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              Home
            </Link>

            <Link
              href="/#about"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              About
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onFocus={() => setServicesOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setServicesOpen(false);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setServicesOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen(true)}
                className="flex items-center gap-1 text-sm font-medium text-[#26322f] hover:text-[#173f35]"
              >
                Services
                <ChevronDown size={15} />
              </button>

              {servicesOpen && (
                <div
                  id="desktop-services-menu"
                  className="absolute left-1/2 top-full z-50 grid w-[min(90vw,1000px)] -translate-x-1/2 grid-cols-2 gap-6 rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] p-6 shadow-xl sm:grid-cols-3 lg:grid-cols-5"
                >
                  {serviceCategories.map((category) => (
                    <div key={category}>
                      <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#c47a5a]">
                        {category}
                      </h2>
                      <ul className="space-y-2">
                        {services
                          .filter((service) => service.category === category)
                          .map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="block text-sm leading-5 text-[#26322f] hover:text-[#6f8f83]"
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#how-it-works"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              How It Works
            </Link>

            <Link
              href="/#contact"
              className="text-sm font-medium text-[#26322f] hover:text-[#173f35]"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/auth/login"
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#173f35] hover:bg-[#173f35]/5"
            >
              Login
            </a>

            <Link
              href="/#appointment"
              className="rounded-full bg-[#173f35] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#102f28]"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile menu */}
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => {
              setOpen((isOpen) => !isOpen);
              setServicesOpen(false);
            }}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#173f35] hover:bg-[#173f35]/5 lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div
            id="mobile-navigation"
            className="max-h-[calc(100dvh-78px)] overflow-y-auto border-t border-[#ddd8ce] py-3 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-[#26322f] hover:bg-[#173f35]/5"
              >
                Home
              </Link>

              <Link
                href="/#about"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-[#26322f] hover:bg-[#173f35]/5"
              >
                About
              </Link>

              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services-menu"
                onClick={() => setServicesOpen((isOpen) => !isOpen)}
                className="flex min-h-11 items-center justify-between rounded-xl px-3 text-left text-base font-medium text-[#26322f] hover:bg-[#173f35]/5"
              >
                Services
                <ChevronDown
                  size={16}
                  className={
                    servicesOpen
                      ? "rotate-180 transition-transform"
                      : "transition-transform"
                  }
                />
              </button>

              {servicesOpen && (
                <div
                  id="mobile-services-menu"
                  className="space-y-1 rounded-xl bg-[#fffdf8] p-2"
                >
                  {serviceCategories.map((category) => (
                    <details key={category} className="group">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg px-3 text-sm font-semibold text-[#173f35] hover:bg-[#173f35]/5">
                        {category}
                        <ChevronDown
                          size={15}
                          className="transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <ul className="space-y-1 pb-2 pl-3">
                        {services
                          .filter((service) => service.category === category)
                          .map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={() => {
                                  setServicesOpen(false);
                                  setOpen(false);
                                }}
                                className="flex min-h-10 items-center rounded-lg px-3 text-sm leading-5 text-[#26322f] hover:bg-[#173f35]/5 hover:text-[#6f8f83]"
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </details>
                  ))}
                </div>
              )}

              <Link
                href="/#how-it-works"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-[#26322f] hover:bg-[#173f35]/5"
              >
                How It Works
              </Link>

              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-[#26322f] hover:bg-[#173f35]/5"
              >
                Contact
              </Link>

              <a
                href="/auth/login"
                className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-[#173f35] px-5 py-3 text-center font-semibold text-white"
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