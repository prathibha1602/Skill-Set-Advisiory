"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#f8f5ef] lg:grid lg:grid-cols-2">

      {/* LEFT SIDE */}
      <section className="relative hidden overflow-hidden bg-[#173f35] lg:flex lg:min-h-screen lg:flex-col lg:justify-between p-12 xl:p-16">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c9a45c]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#c47a5a]/10 blur-3xl" />

        <Link
          href="/"
          className="relative z-10 text-xl font-semibold tracking-tight text-white"
        >
          Skillset<span className="text-[#c9a45c]">Advisory</span>
        </Link>

        <div className="relative z-10 max-w-lg">

          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#c9a45c]">
            <ShieldCheck size={27} />
          </div>

          <h1 className="text-5xl font-semibold leading-tight tracking-[-0.04em] text-white xl:text-6xl">
            Your business.
            <br />
            Your progress.
            <br />
            <span className="text-[#c9a45c]">
              One place.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-7 text-white/60">
            Manage your services, documents, appointments, quotations
            and communication with Skillset Advisory.
          </p>

        </div>

        <div className="relative z-10 flex items-center gap-3 text-sm text-white/40">
          <div className="h-px w-10 bg-white/20" />
          Secure client portal
        </div>

      </section>


      {/* RIGHT SIDE */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <Link
            href="/"
            className="mb-12 block text-center text-xl font-semibold tracking-tight text-[#173f35] lg:hidden"
          >
            Skillset<span className="text-[#c47a5a]">Advisory</span>
          </Link>

          <div className="mb-10">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
              Welcome back
            </p>

            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#173f35]">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#68736f]">
              Access your Skillset Advisory portal and manage your
              services in one place.
            </p>

          </div>


          <form className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#26322f]"
              >
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] pl-11 pr-4 text-sm text-[#26322f] outline-none transition focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                />

              </div>
            </div>


            {/* Password */}
            <div>

              <div className="mb-2 flex items-center justify-between">

                <label
                  htmlFor="password"
                  className="text-sm font-medium text-[#26322f]"
                >
                  Password
                </label>

                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-semibold text-[#c47a5a] hover:text-[#173f35]"
                >
                  Forgot password?
                </Link>

              </div>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] pl-11 pr-12 text-sm text-[#26322f] outline-none transition focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a918d] hover:text-[#173f35]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>


            {/* Remember */}
            <div className="flex items-center gap-2">

              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-[#c9c3b8] accent-[#173f35]"
              />

              <label
                htmlFor="remember"
                className="text-sm text-[#68736f]"
              >
                Remember me
              </label>

            </div>


            {/* Login */}
            <button
              type="submit"
              className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#173f35] font-semibold text-white transition hover:bg-[#102f28]"
            >
              Sign in
              <ArrowRight size={17} />
            </button>

          </form>


          {/* Register */}
          <p className="mt-8 text-center text-sm text-[#68736f]">

            Don&apos;t have an account?{" "}

            <Link
              href="/auth/register"
              className="font-semibold text-[#173f35] underline decoration-[#c47a5a] underline-offset-4"
            >
              Create an account
            </Link>

          </p>


          {/* Security */}
          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-[#8a918d]">
            <ShieldCheck size={15} />
            Your information is protected and kept confidential.
          </div>

        </div>

      </section>

    </main>
  );
}