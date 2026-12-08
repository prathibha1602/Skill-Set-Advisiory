const testimonials = [
  {
    name: "Mangal Paranthaman",
    service: "Accounting Support / Digital Signature",
    review:
      "I recently had my Digital Signature work done by Sankar Sir, and I am extremely satisfied with his service. He was very helpful and guided me through the entire process step by step, making everything simple and easy to understand. He completed the work within just 15 minutes, which was really impressive. More than the quick service, I truly appreciated his humble nature, patience, and willingness to help. Highly recommend his service!",
  },
  {
    name: "Muthu Vel",
    service: "GST Registration",
    review:
      "I approached Skill Set Advisory, Ambattur for new GST registration. I called around 11 AM and received a very clear explanation about the required documents from Mr. Sankar Narayanan sir. I sent all the details and documents, and I got my GST registration before 5 PM on the same day. Excellent service, quick response, and reasonable price. Highly recommended for GST registration and business-related services.",
  },
  {
    name: "Banu Sather",
    service: "Tax & Filing",
    review:
      "Very good service and timely filing. The back-office coordination is excellent, and they are very responsive and supportive. Really happy with their service. Highly recommended!",
  },
  {
    name: "Titi's Crafts",
    service: "Audit & Advisory",
    review:
      "A trustworthy and dependable auditor office. They provide clear guidance, maintain professionalism, and completed the work efficiently. Would definitely recommend them.",
  },
  {
    name: "Srinivasan Rangaraj",
    service: "Income Tax Filing",
    review:
      "Mr. Shankar - Skill Set Advisory does a good service and his follow up is well appreciated.",
  },
  {
    name: "Poornakala C",
    service: "Income Tax & Accounting",
    review:
      "High professional, clear explanations on tax concepts, exceptional and excellent service at nominal cost.",
  },
];

type Testimonial = (typeof testimonials)[number];

function ReviewCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex w-full flex-col rounded-3xl border border-[#ddd8ce] bg-[#f8f5ef] p-5 sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-[#ddd8ce] bg-[#fffdf8] px-2.5 py-1 text-[10px] font-semibold text-[#68736f] sm:text-xs">
          Google Review
        </span>
        <span
          className="shrink-0 text-base tracking-[0.12em] text-[#c9a45c]"
          role="img"
          aria-label="5 out of 5 stars"
        >
          ★★★★★
        </span>
      </div>

      <p className="mt-5 flex-1 leading-7 text-[#26322f]">
        “{testimonial.review}”
      </p>

      <div className="mt-7 border-t border-[#ddd8ce] pt-5">
        <p className="font-semibold text-[#173f35]">
          {testimonial.name}
        </p>

        <p className="mt-1 text-sm text-[#68736f]">
          Service: {testimonial.service}
        </p>
      </div>
    </div>
  );
}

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

        <div
          className="reviews-marquee relative mt-10 overflow-hidden md:mt-14"
          role="region"
          aria-label="Client reviews"
        >
          <div className="reviews-marquee-track flex w-max">
            <div className="flex shrink-0 items-stretch gap-4 pr-4 md:gap-5 md:pr-5">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="flex w-[min(82vw,360px)] md:min-h-[500px] md:w-[380px] lg:w-[420px]"
                >
                  <ReviewCard testimonial={testimonial} />
                </div>
              ))}
            </div>
            <div
              className="flex shrink-0 items-stretch gap-4 pr-4 md:gap-5 md:pr-5"
              aria-hidden="true"
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="flex w-[min(82vw,360px)] md:min-h-[500px] md:w-[380px] lg:w-[420px]"
                >
                  <ReviewCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-[#fffdf8] to-transparent md:block lg:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-[#fffdf8] to-transparent md:block lg:w-24"
          />
        </div>

        <div className="mt-8 text-center md:mt-10">
          <a
            href="https://share.google"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#173f35] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#102f28] sm:px-6"
          >
            Read all reviews on Google
          </a>
        </div>

      </div>
    </section>
  );
}