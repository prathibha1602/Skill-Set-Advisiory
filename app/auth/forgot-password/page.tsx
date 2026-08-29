"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5ef] px-5 py-12">

      <div className="w-full max-w-md">

        <Link
          href="/auth/login"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#68736f] hover:text-[#173f35]"
        >
          <ArrowLeft size={16} />
          Back to login
        </Link>


        <div className="rounded-[32px] border border-[#ddd8ce] bg-[#fffdf8] p-7 shadow-xl shadow-[#173f35]/5 sm:p-10">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173f35] text-white">
            <Mail size={23} />
          </div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
            Account Recovery
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#173f35]">
            Forgot your password?
          </h1>

          <p className="mt-4 text-sm leading-6 text-[#68736f]">
            Enter the email address associated with your account.
            We&apos;ll send you instructions to reset your password.
          </p>


          <form className="mt-8">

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


            <button
              type="submit"
              className="mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#173f35] font-semibold text-white hover:bg-[#102f28]"
            >
              Send Reset Instructions
              <ArrowRight size={17} />
            </button>

          </form>


          <p className="mt-7 text-center text-xs leading-5 text-[#8a918d]">
            If an account exists with this email address, you will
            receive password reset instructions.
          </p>

        </div>

      </div>

    </main>
  );
}