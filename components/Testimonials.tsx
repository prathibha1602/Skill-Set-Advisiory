const testimonials = [
  {
    name: "Priya S.",
    role: "Business Owner",
    review:
      "The entire process felt much easier because I could see exactly where my service was at every stage.",
  },
  {
    name: "Arun K.",
    role: "Startup Founder",
    review:
      "The team was responsive, professional and explained everything clearly. I never felt lost during the process.",
  },
  {
    name: "Meena R.",
    role: "Entrepreneur",
    review:
      "Having documents, invoices and service updates in one place made managing my business requirements much simpler.",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-[#fffdf8]">
      <div className="container-custom">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
            Client Stories
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-[#173f35] sm:text-4xl lg:text-5xl">
            Trusted by people
            <br />
            building something meaningful.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-3xl border border-[#ddd8ce] bg-[#f8f5ef] p-5 sm:p-7"
            >
              <div className="text-xl tracking-widest text-[#c9a45c]">
                ★★★★★
              </div>

              <p className="mt-5 leading-7 text-[#26322f]">
                “{testimonial.review}”
              </p>

              <div className="mt-7 border-t border-[#ddd8ce] pt-5">
                <p className="font-semibold text-[#173f35]">
                  {testimonial.name}
                </p>

                <p className="mt-1 text-sm text-[#68736f]">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}