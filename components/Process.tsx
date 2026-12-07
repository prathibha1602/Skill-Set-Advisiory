const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Choose a service or book a consultation with our advisory team.",
  },
  {
    number: "02",
    title: "Share your requirements",
    description:
      "Upload the necessary documents and provide the information needed.",
  },
  {
    number: "03",
    title: "We handle the process",
    description:
      "Your assigned professional works on the service and keeps you updated.",
  },
  {
    number: "04",
    title: "Track everything",
    description:
      "Monitor progress, documents, quotations, invoices and communication from your dashboard.",
  },
];

export default function Process() {
  return (
    <section id="how-it-works" className="section-padding bg-[#173f35]">
      <div className="container-custom">

        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c9a45c]">
            Simple Process
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            From request to completion,
            <br />
            without the confusion.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-7"
            >
              <span className="text-4xl font-semibold text-[#c9a45c]">
                {step.number}
              </span>

              <h3 className="mt-7 text-xl font-semibold text-white">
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
  );
}