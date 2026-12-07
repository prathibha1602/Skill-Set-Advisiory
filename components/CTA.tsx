import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="appointment" className="py-14 sm:py-20">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-[#c47a5a] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-20 lg:py-16">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Ready when you are
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Let&apos;s make your next business decision simpler.
            </h2>

            <p className="mt-4 text-base leading-7 text-white/80 sm:mt-5">
              Tell us what you need and our team will help you find the
              right path forward.
            </p>

            <a
              href="/login"
              className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#173f35] hover:bg-white sm:mt-8 sm:px-6 sm:py-3.5 sm:text-base"
            >
              Get Started
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}