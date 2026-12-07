import {
  HeartHandshake,
  LockKeyhole,
  MessageCircle,
  Workflow,
} from "lucide-react";

const features = [
  {
    icon: HeartHandshake,
    title: "Human Support",
    description:
      "Talk to a real professional who understands your requirements.",
  },
  {
    icon: Workflow,
    title: "One Simple Platform",
    description:
      "Track services, documents, progress, invoices and appointments in one place.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description:
      "Stay connected with your assigned employee through secure messaging.",
  },
  {
    icon: LockKeyhole,
    title: "Secure & Organized",
    description:
      "Your documents and service information are handled through a secure system.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="section-padding bg-[#f8f5ef]">
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">

          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
              Why Skillset
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#173f35] sm:text-4xl lg:text-5xl">
              Business advice that feels
              <span className="text-[#6f8f83]">
                {" "}human.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-[#68736f] sm:mt-6 sm:leading-8">
              We believe professional advisory should not feel complicated.
              Skillset Advisory brings services, people and progress together
              so you always know what is happening.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-[#173f35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#102f28] sm:mt-8 sm:px-6 sm:py-3.5 sm:text-base"
            >
              Talk to an Advisor
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5 sm:p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6f8f83]/10 text-[#173f35]">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-5 font-semibold text-[#173f35]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#68736f]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}