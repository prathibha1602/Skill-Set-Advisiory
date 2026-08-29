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
        <div className="grid min-h-[680px] items-center gap-16 py-20 lg:grid-cols-[1.05fr_.95fr]">
          
          {/* Left */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c9a45c]/30 bg-[#fffdf8] px-4 py-2 text-sm font-medium text-[#173f35] shadow-sm">
              <Sparkles size={15} className="text-[#c9a45c]" />
              Trusted Advisory. Thoughtful Solutions.
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#173f35] sm:text-6xl lg:text-7xl">
              Your business.
              <br />
              <span className="text-[#c47a5a]">
                Made simpler.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#68736f]">
              From starting your business to managing compliance, taxation
              and growth, Skillset Advisory gives you the expertise and
              support you need at every step.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#services"
                className="group flex items-center justify-center gap-2 rounded-full bg-[#173f35] px-7 py-4 font-semibold text-white shadow-lg shadow-[#173f35]/10 hover:bg-[#102f28]"
              >
                Explore Services
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#appointment"
                className="flex items-center justify-center rounded-full border border-[#173f35]/20 bg-[#fffdf8] px-7 py-4 font-semibold text-[#173f35] hover:border-[#173f35]/40"
              >
                Book a Consultation
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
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
          <div className="relative mx-auto w-full max-w-[500px]">
            
            <div className="relative overflow-hidden rounded-[36px] bg-[#173f35] p-6 shadow-2xl shadow-[#173f35]/20">
              
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[30px] border-[#c9a45c]/20" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/60">
                      Client Overview
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-white">
                      Everything in one place
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <Sparkles size={18} className="text-[#c9a45c]" />
                  </div>
                </div>

                {/* Progress card */}
                <div className="mt-7 rounded-2xl bg-[#fffdf8] p-5">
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

                  <div className="mt-6">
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

                  <div className="mt-6 space-y-3">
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
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-xs text-white/50">
                      Documents
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      12
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-5">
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