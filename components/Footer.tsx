export default function Footer() {
  return (
    <footer id="contact" className="bg-[#102f28] text-white">
      <div className="container-custom py-12 sm:py-16">

        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          <div className="lg:col-span-2">
            <div className="text-xl font-bold tracking-wide">
              SKILLSET
            </div>

            <div className="text-xs tracking-[0.3em] text-[#6f8f83]">
              ADVISORY
            </div>

            <p className="mt-5 max-w-md leading-7 text-white/60">
              Professional business, taxation, compliance and advisory
              services designed to make complex business tasks simpler.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Company</h3>

            <div className="mt-5 space-y-3 text-sm text-white/60">
              <a href="#" className="block hover:text-white">
                Home
              </a>
              <a href="#about" className="block hover:text-white">
                About
              </a>
              <a href="#services" className="block hover:text-white">
                Services
              </a>
              <a href="#contact" className="block hover:text-white">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Get in touch</h3>

            <div className="mt-5 space-y-3 text-sm text-white/60">
              <p>hello@skillsetadvisory.com</p>
              <p>+91 XXXXX XXXXX</p>
              <p>India</p>
            </div>
          </div>

        </div>

        <div className="mt-14 border-t border-white/10 pt-7 text-sm text-white/40">
          © 2026 Skillset Advisory. All rights reserved.
        </div>

      </div>
    </footer>
  );
}