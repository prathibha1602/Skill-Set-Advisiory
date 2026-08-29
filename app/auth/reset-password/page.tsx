"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5ef] px-5 py-12">

      <div className="w-full max-w-md">

        <Link
          href="/"
          className="mb-10 block text-center text-xl font-semibold tracking-tight text-[#173f35]"
        >
          Skillset<span className="text-[#c47a5a]">Advisory</span>
        </Link>


        <div className="rounded-[32px] border border-[#ddd8ce] bg-[#fffdf8] p-7 shadow-xl shadow-[#173f35]/5 sm:p-10">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6f8f83]/15 text-[#4f8068]">
            <CheckCircle2 size={25} />
          </div>


          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#c47a5a]">
            New Password
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#173f35]">
            Create a new password
          </h1>

          <p className="mt-4 text-sm leading-6 text-[#68736f]">
            Choose a strong password that you haven&apos;t used before.
          </p>


          <form className="mt-8 space-y-5">

            {/* Password */}
            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#26322f]"
              >
                New password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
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


            {/* Confirm */}
            <div>

              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-[#26322f]"
              >
                Confirm password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                />

                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm new password"
                  className="h-13 w-full rounded-2xl border border-[#ddd8ce] bg-[#f8f5ef] pl-11 pr-12 text-sm outline-none focus:border-[#6f8f83] focus:ring-4 focus:ring-[#6f8f83]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a918d]"
                >
                  {showConfirm ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>


            <button
              type="submit"
              className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#173f35] font-semibold text-white hover:bg-[#102f28]"
            >
              Reset Password
              <ArrowRight size={17} />
            </button>

          </form>


          <div className="mt-7 text-center">

            <Link
              href="/auth/login"
              className="text-sm font-semibold text-[#173f35] hover:text-[#c47a5a]"
            >
              Return to login
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}