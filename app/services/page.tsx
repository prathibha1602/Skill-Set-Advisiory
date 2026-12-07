"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { serviceCategories, services } from "@/data/services";

const categories = ["All", ...serviceCategories];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" ||
        service.category === selectedCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        service.title.toLowerCase().includes(searchText) ||
        service.shortDescription.toLowerCase().includes(searchText) ||
        service.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f5ef]">

        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#ddd8ce]">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#c9a45c]/10 blur-3xl" />

          <div className="container-custom relative py-16 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
                Our Services
              </span>

              <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#173f35] sm:text-4xl lg:text-6xl">
                Professional support for
                <span className="text-[#6f8f83]">
                  {" "}every stage.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-[#68736f] sm:mt-6 sm:text-lg sm:leading-8">
                From starting your business to managing taxation,
                accounting, compliance and growth, find the support
                you need in one place.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-[78px] z-30 border-b border-[#ddd8ce] bg-[#f8f5ef]/95 py-4 backdrop-blur-xl sm:py-5">
          <div className="container-custom">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <SlidersHorizontal
                  size={17}
                  className="mr-1 shrink-0 text-[#68736f]"
                />

                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
                      selectedCategory === category
                        ? "bg-[#173f35] text-white"
                        : "bg-[#fffdf8] text-[#68736f] hover:text-[#173f35]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68736f]"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search services..."
                  className="h-11 w-full rounded-full border border-[#ddd8ce] bg-[#fffdf8] pl-11 pr-4 text-sm outline-none transition focus:border-[#6f8f83]"
                />
              </div>

            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-padding">
          <div className="container-custom">

            <div className="mb-8 flex items-center justify-between">
              <p className="text-sm text-[#68736f]">
                Showing{" "}
                <span className="font-semibold text-[#26322f]">
                  {filteredServices.length}
                </span>{" "}
                services
              </p>
            </div>

            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.slug}
                    service={service}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] py-20 text-center">
                <h3 className="text-xl font-semibold text-[#173f35]">
                  No services found
                </h3>

                <p className="mt-2 text-sm text-[#68736f]">
                  Try another search or category.
                </p>
              </div>
            )}

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}