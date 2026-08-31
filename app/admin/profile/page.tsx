"use client";

import {
  Camera,
  CheckCircle2,
  LockKeyhole,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useState } from "react";

export default function AdminProfilePage() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@skillsetadvisory.com");
  const [phone, setPhone] = useState("+91 98765 43210");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [saved, setSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    setPasswordSaved(true);

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setTimeout(() => {
      setPasswordSaved(false);
    }, 3000);
  };

  return (
    <div className="space-y-8">

      {/* ========================================= */}
      {/* PAGE HEADER */}
      {/* ========================================= */}

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a09b91]">
          Account
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#173f35] sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-[#68736f]">
          Manage your administrator account and security settings.
        </p>
      </div>


      {/* ========================================= */}
      {/* PROFILE OVERVIEW */}
      {/* ========================================= */}

      <section className="overflow-hidden rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] bg-[#faf7f1] px-6 py-6 sm:px-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

            {/* AVATAR */}

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#173f35] text-2xl font-bold text-white shadow-sm">
                {name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>

              <button
                type="button"
                className="
                  absolute -bottom-2 -right-2
                  flex h-9 w-9 items-center justify-center
                  rounded-xl border-4 border-[#faf7f1]
                  bg-[#c47a5a]
                  text-white
                  transition hover:bg-[#ad674b]
                "
                aria-label="Change profile photo"
              >
                <Camera size={15} />
              </button>

            </div>


            {/* DETAILS */}

            <div>

              <h2 className="text-lg font-semibold text-[#173f35]">
                {name}
              </h2>

              <p className="mt-1 text-sm text-[#68736f]">
                Administrator
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#173f35]/10 px-3 py-1.5 text-[10px] font-bold text-[#173f35]">
                <ShieldCheck size={13} />
                Admin Account
              </div>

            </div>

          </div>

        </div>


        {/* PROFILE FORM */}

        <form
          onSubmit={handleProfileSave}
          className="space-y-6 p-6 sm:p-8"
        >

          <div>

            <h3 className="text-base font-semibold text-[#173f35]">
              Personal Information
            </h3>

            <p className="mt-1 text-xs text-[#8a918d]">
              Update the information associated with your administrator account.
            </p>

          </div>


          <div className="grid gap-5 md:grid-cols-2">

            {/* NAME */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#26322f]">
                Full Name
              </label>

              <div className="relative">

                <UserRound
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
                />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="
                    h-11 w-full rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#faf7f1]
                    pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    transition
                    focus:border-[#173f35]
                    focus:bg-[#fffdf8]
                  "
                />

              </div>

            </div>


            {/* EMAIL */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#26322f]">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="
                    h-11 w-full rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#faf7f1]
                    pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    transition
                    focus:border-[#173f35]
                    focus:bg-[#fffdf8]
                  "
                />

              </div>

            </div>


            {/* PHONE */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#26322f]">
                Phone Number
              </label>

              <div className="relative">

                <Phone
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="
                    h-11 w-full rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#faf7f1]
                    pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    transition
                    focus:border-[#173f35]
                    focus:bg-[#fffdf8]
                  "
                />

              </div>

            </div>


            {/* ROLE */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#26322f]">
                Role
              </label>

              <div className="
                flex h-11 items-center gap-3
                rounded-2xl
                border border-[#ddd8ce]
                bg-[#f3efe7]
                px-4
              ">

                <ShieldCheck
                  size={17}
                  className="text-[#173f35]"
                />

                <span className="text-sm text-[#68736f]">
                  Administrator
                </span>

              </div>

            </div>

          </div>


          {/* SAVE */}

          <div className="flex flex-col justify-between gap-4 border-t border-[#eee9df] pt-6 sm:flex-row sm:items-center">

            {saved ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#173f35]">
                <CheckCircle2 size={16} />
                Profile updated successfully.
              </div>
            ) : (
              <p className="text-xs text-[#8a918d]">
                Keep your contact information up to date.
              </p>
            )}

            <button
              type="submit"
              className="
                inline-flex items-center justify-center gap-2
                rounded-xl bg-[#173f35]
                px-5 py-3
                text-xs font-semibold text-white
                transition
                hover:bg-[#0f332b]
              "
            >
              <Save size={15} />
              Save Changes
            </button>

          </div>

        </form>

      </section>


      {/* ========================================= */}
      {/* PASSWORD */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] px-6 py-5 sm:px-8">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
              <LockKeyhole size={18} />
            </div>

            <div>

              <h2 className="text-base font-semibold text-[#173f35]">
                Change Password
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Update your administrator account password.
              </p>

            </div>

          </div>

        </div>


        <form
          onSubmit={handlePasswordChange}
          className="space-y-5 p-6 sm:p-8"
        >

          <div className="grid gap-5 md:grid-cols-3">

            {/* CURRENT PASSWORD */}

            <PasswordField
              label="Current Password"
              value={currentPassword}
              onChange={setCurrentPassword}
              placeholder="Enter current password"
            />

            {/* NEW PASSWORD */}

            <PasswordField
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              placeholder="Enter new password"
            />

            {/* CONFIRM PASSWORD */}

            <PasswordField
              label="Confirm Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Confirm new password"
            />

          </div>


          <div className="flex flex-col justify-between gap-4 border-t border-[#eee9df] pt-5 sm:flex-row sm:items-center">

            {passwordSaved ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#173f35]">
                <CheckCircle2 size={16} />
                Password updated successfully.
              </div>
            ) : (
              <p className="text-xs text-[#8a918d]">
                Use a strong password that you don't use elsewhere.
              </p>
            )}

            <button
              type="submit"
              className="
                inline-flex items-center justify-center gap-2
                rounded-xl bg-[#f3efe7]
                px-5 py-3
                text-xs font-semibold text-[#173f35]
                transition
                hover:bg-[#173f35]
                hover:text-white
              "
            >
              <LockKeyhole size={15} />
              Update Password
            </button>

          </div>

        </form>

      </section>


      {/* ========================================= */}
      {/* ADMIN ACCESS INFORMATION */}
      {/* ========================================= */}

      <div className="rounded-3xl border border-[#ddd8ce] bg-[#f3efe7] p-5 sm:p-6">

        <div className="flex gap-3">

          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fffdf8] text-[#173f35]">
            <ShieldCheck size={17} />
          </div>

          <div>

            <p className="text-sm font-semibold text-[#173f35]">
              Administrator Access
            </p>

            <p className="mt-1 text-xs leading-5 text-[#68736f]">
              This account has administrative access to manage clients,
              employees, client requests and payment records.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}


/* ========================================= */
/* PASSWORD FIELD */
/* ========================================= */

function PasswordField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>

      <label className="mb-2 block text-xs font-semibold text-[#26322f]">
        {label}
      </label>

      <div className="relative">

        <LockKeyhole
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
        />

        <input
          type="password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="
            h-11 w-full rounded-2xl
            border border-[#ddd8ce]
            bg-[#faf7f1]
            pl-11 pr-4
            text-sm text-[#26322f]
            outline-none
            transition
            placeholder:text-[#aaa59c]
            focus:border-[#173f35]
            focus:bg-[#fffdf8]
          "
        />

      </div>

    </div>
  );
}