import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="appointment" className="px-5 py-20">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-[36px] bg-[#c47a5a] px-7 py-16 sm:px-14 lg:px-20">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Ready when you are
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Let's make your next business decision simpler.
            </h2>

            <p className="mt-5 leading-7 text-white/80">
              Tell us what you need and our team will help you find the
              right path forward.
            </p>

            <a
              href="/login"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#fffdf8] px-6 py-3.5 font-semibold text-[#173f35] hover:bg-white"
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