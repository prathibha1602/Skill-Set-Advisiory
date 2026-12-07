import Link from "next/link";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";

export default function Services() {
  const featuredServices = services.filter((service) => service.popular);

  return (
    <section id="services" className="section-padding bg-[#fffdf8]">
      <div className="container-custom">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
            What We Do
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#173f35] sm:text-4xl lg:text-5xl">
            Everything your business needs,
            <br className="hidden sm:block" />
            <span className="text-[#6f8f83]">
              under one roof.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-[#68736f]">
            From registration and taxation to compliance and advisory,
            our services are designed to make complex business tasks easier.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#173f35]/20 bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#173f35] hover:border-[#173f35]/40 sm:px-6 sm:py-3.5"
          >
            View All Services
          </Link>
        </div>

      </div>
    </section>
  );
}