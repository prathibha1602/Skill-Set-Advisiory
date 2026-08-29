import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getServiceBySlug, services } from "@/data/services";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailsPage({
  params,
}: Props) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#f8f5ef]">

        {/* Hero */}
        <section className="border-b border-[#ddd8ce]">
          <div className="container-custom py-12 sm:py-16">

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#68736f] hover:text-[#173f35]"
            >
              <ArrowLeft size={16} />
              All Services
            </Link>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">

              <div>
                <span className="rounded-full bg-[#c47a5a]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#c47a5a]">
                  {service.category}
                </span>

                <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-[#173f35] sm:text-6xl">
                  {service.title}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-[#68736f]">
                  {service.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-full bg-[#173f35] px-6 py-3.5 font-semibold text-white hover:bg-[#102f28]"
                  >
                    Get Started
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    href="/#appointment"
                    className="inline-flex items-center gap-2 rounded-full border border-[#173f35]/20 bg-[#fffdf8] px-6 py-3.5 font-semibold text-[#173f35] hover:border-[#173f35]/40"
                  >
                    Book Consultation
                  </Link>
                </div>
              </div>

              {/* Price card */}
              <div className="h-fit rounded-[28px] bg-[#173f35] p-7 text-white shadow-xl shadow-[#173f35]/10">
                <p className="text-sm text-white/60">
                  Starting from
                </p>

                <p className="mt-2 text-4xl font-semibold">
                  {service.startingPrice}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <div className="flex items-center gap-3">
                  <Clock3
                    size={19}
                    className="text-[#c9a45c]"
                  />

                  <div>
                    <p className="text-xs text-white/50">
                      Typical timeline
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {service.timeline}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <ShieldCheck
                    size={19}
                    className="text-[#c9a45c]"
                  />

                  <p className="text-sm text-white/80">
                    Professional support throughout the process
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="section-padding">
          <div className="container-custom">

            <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">

              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
                  Why Choose This Service
                </span>

                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#173f35]">
                  What you get
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex gap-3 rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] p-5"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#6f8f83]/15 text-[#4f8068]">
                      <Check size={15} />
                    </div>

                    <p className="text-sm leading-6 text-[#26322f]">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="section-padding bg-[#fffdf8]">
          <div className="container-custom">

            <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">

              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
                  Requirements
                </span>

                <h2 className="mt-4 text-4xl font-semibold text-[#173f35]">
                  Documents you may need
                </h2>

                <p className="mt-5 max-w-lg leading-7 text-[#68736f]">
                  The exact requirements may vary depending on your
                  individual circumstances. Our team will confirm the
                  final requirements after reviewing your request.
                </p>
              </div>

              <div className="rounded-[28px] border border-[#ddd8ce] bg-[#f8f5ef] p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173f35] text-white">
                    <FileCheck2 size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#173f35]">
                      Required documents
                    </h3>

                    <p className="text-sm text-[#68736f]">
                      Prepare these before getting started
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {service.requirements.map((requirement) => (
                    <div
                      key={requirement}
                      className="flex items-center gap-3 rounded-xl bg-[#fffdf8] px-4 py-3"
                    >
                      <Check
                        size={16}
                        className="text-[#6f8f83]"
                      />

                      <span className="text-sm text-[#26322f]">
                        {requirement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section-padding bg-[#173f35]">
          <div className="container-custom">

            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c9a45c]">
                Our Process
              </span>

              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                A clear path from
                <br />
                request to completion.
              </h2>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {service.process.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="text-3xl font-semibold text-[#c9a45c]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="mt-6 font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-[#f8f5ef]">
          <div className="container-custom">

            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
                FAQ
              </span>

              <h2 className="mt-4 text-4xl font-semibold text-[#173f35]">
                Frequently asked questions
              </h2>
            </div>

            <div className="mx-auto mt-12 max-w-3xl space-y-3">
              {service.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] p-5"
                >
                  <summary className="cursor-pointer list-none font-semibold text-[#173f35]">
                    <div className="flex items-center justify-between gap-5">
                      {faq.question}

                      <span className="text-2xl font-light text-[#6f8f83] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </div>
                  </summary>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#68736f]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-5 pb-20">
          <div className="container-custom">
            <div className="overflow-hidden rounded-[32px] bg-[#c47a5a] px-7 py-14 sm:px-14">

              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                    Ready to get started?
                  </p>

                  <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                    Let&apos;s take care of your {service.title.toLowerCase()}.
                  </h2>

                  <p className="mt-3 text-white/75">
                    Submit your requirement and our team will guide you
                    through the next steps.
                  </p>
                </div>

                <Link
                  href="/login"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#fffdf8] px-7 py-4 font-semibold text-[#173f35] hover:bg-white"
                >
                  Get Started
                  <ArrowRight size={18} />
                </Link>

              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}