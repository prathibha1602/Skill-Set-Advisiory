"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#f8f5ef]">

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-5 py-12">

        <div className="w-full max-w-2xl">

          {/* Logo */}
          <Link
            href="/"
            className="mb-10 block text-center text-xl font-semibold tracking-tight text-[#173f35]"
          >
            Skillset<span className="text-[#c47a5a]">Advisory</span>
          </Link>


          <div className="rounded-[32px] border border-[#ddd8ce] bg-[#fffdf8] p-7 shadow-xl shadow-[#173f35]/5 sm:p-10">

            <div className="text-center">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
                Client Registration
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#173f35]">
                Create your account
              </h1>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#68736f]">
                Create your client account to request services, track
                progress, manage documents and communicate with our team.
              </p>

            </div>


            <form className="mt-10 space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#26322f]"
                >
                  Full name
                </label>

                <div className="relative">

                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                  />

                  <input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#f8f5ef] pl-11 pr-4 text-sm outline-none focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                  />

                </div>
              </div>


              <div className="grid gap-5 sm:grid-cols-2">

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
                      className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#f8f5ef] pl-11 pr-4 text-sm outline-none focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                    />

                  </div>

                </div>


                {/* Phone */}
                <div>

                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-[#26322f]"
                  >
                    Phone number
                  </label>

                  <div className="relative">

                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                    />

                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#f8f5ef] pl-11 pr-4 text-sm outline-none focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                    />

                  </div>

                </div>

              </div>


              {/* Password */}
              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-[#26322f]"
                >
                  Create password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#f8f5ef] pl-11 pr-12 text-sm outline-none focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>


              {/* Terms */}
              <div className="flex items-start gap-3 pt-2">

                <input
                  id="terms"
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded accent-[#173f35]"
                />

                <label
                  htmlFor="terms"
                  className="text-xs leading-5 text-[#68736f]"
                >
                  I agree to the Skillset Advisory terms of service
                  and privacy policy.
                </label>

              </div>


              <button
                type="submit"
                className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#173f35] font-semibold text-white transition hover:bg-[#102f28]"
              >
                Create Client Account
                <ArrowRight size={17} />
              </button>

            </form>


            <p className="mt-8 text-center text-sm text-[#68736f]">

              Already have an account?{" "}

              <Link
                href="/auth/login"
                className="font-semibold text-[#173f35] underline decoration-[#c47a5a] underline-offset-4"
              >
                Sign in
              </Link>

            </p>

          </div>

        </div>

      </div>

    </main>
  );
}