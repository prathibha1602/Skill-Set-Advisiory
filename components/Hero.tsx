import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      
      {/* Decorative circles */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c9a45c]/10 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#6f8f83]/10 blur-3xl" />

      <div className="container-custom relative">
        <div className="grid min-h-0 items-center gap-12 pt-8 pb-14 sm:pt-8 sm:pb-16 md:py-16 lg:min-h-[min(680px,calc(100vh-100px))] lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-8">
          
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c9a45c]/30 bg-[#fffdf8] px-3 py-2 text-xs font-medium text-[#173f35] shadow-sm sm:mb-7 sm:px-4 sm:text-sm lg:mb-5">
              <Sparkles size={15} className="text-[#c9a45c]" />
              Trusted Advisory. Thoughtful Solutions.
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#173f35] sm:text-5xl sm:leading-[1.05] lg:text-7xl">
              Your business.
              <br />
              <span className="text-[#c47a5a]">
                Made simpler.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#68736f] sm:mt-7 sm:text-lg sm:leading-8 lg:mt-5">
              From starting your business to managing compliance, taxation
              and growth, Skillset Advisory gives you the expertise and
              support you need at every step.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row lg:mt-7">
              <a
                href="#services"
                className="group flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#173f35] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173f35]/10 hover:bg-[#102f28] sm:px-7 sm:py-4 sm:text-base"
              >
                Explore Services
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#appointment"
                className="flex min-h-12 items-center justify-center rounded-full border border-[#173f35]/20 bg-[#fffdf8] px-5 py-3.5 text-sm font-semibold text-[#173f35] hover:border-[#173f35]/40 sm:px-7 sm:py-4 sm:text-base"
              >
                Book a Consultation
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 sm:mt-10 sm:gap-x-7 lg:mt-7">
              {[
                "Business Advisory",
                "Tax & Compliance",
                "Professional Support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#68736f]"
                >
                  <CheckCircle2
                    size={17}
                    className="text-[#6f8f83]"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative mx-auto hidden w-full max-w-[500px] md:block">
            
            <div className="relative overflow-hidden rounded-3xl bg-[#173f35] p-4 shadow-2xl shadow-[#173f35]/20 sm:rounded-[36px] sm:p-6 lg:p-5">
              
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[30px] border-[#c9a45c]/20" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/60">
                      Client Overview
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                      Everything in one place
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <Sparkles size={18} className="text-[#c9a45c]" />
                  </div>
                </div>

                {/* Progress card */}
                <div className="mt-6 rounded-2xl bg-[#fffdf8] p-4 sm:mt-7 sm:p-5 lg:mt-5 lg:p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#68736f]">
                        Active Service
                      </p>
                      <h4 className="mt-1 font-semibold text-[#26322f]">
                        GST Registration
                      </h4>
                    </div>

                    <span className="rounded-full bg-[#6f8f83]/10 px-3 py-1 text-xs font-semibold text-[#4f8068]">
                      In Progress
                    </span>
                  </div>

                  <div className="mt-6 lg:mt-4">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-[#68736f]">
                        Service progress
                      </span>
                      <span className="font-semibold text-[#173f35]">
                        75%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#ddd8ce]">
                      <div className="h-full w-[75%] rounded-full bg-[#6f8f83]" />
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 lg:mt-4 lg:space-y-2">
                    {[
                      ["Documents verified", true],
                      ["Application prepared", true],
                      ["Application submitted", true],
                      ["Government verification", false],
                    ].map(([text, done]) => (
                      <div
                        key={String(text)}
                        className="flex items-center gap-3 text-sm"
                      >
                        <div
                          className={`h-2.5 w-2.5 rounded-full ${
                            done
                              ? "bg-[#6f8f83]"
                              : "border-2 border-[#c9a45c]"
                          }`}
                        />

                        <span
                          className={
                            done
                              ? "text-[#26322f]"
                              : "text-[#68736f]"
                          }
                        >
                          {String(text)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom stats */}
                <div className="mt-4 grid grid-cols-2 gap-4 lg:mt-3 lg:gap-3">
                  <div className="rounded-2xl bg-white/10 p-4 sm:p-5 lg:p-4">
                    <p className="text-xs text-white/50">
                      Documents
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      12
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4 sm:p-5 lg:p-4">
                    <p className="text-xs text-white/50">
                      Tasks Completed
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      08
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c9a45c]/15 text-xl">
                  ★
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#173f35]">
                    Trusted Support
                  </p>
                  <p className="text-xs text-[#68736f]">
                    Every step. Every service.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}