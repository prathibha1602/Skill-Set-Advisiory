"use client";

import {
  Building2,
  Edit3,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-5xl">

      {/* HEADER */}

      <div>

        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c47a5a]">
          Account
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-[#173f35]">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-[#68736f]">
          View and manage your client information.
        </p>

      </div>


      {/* PROFILE CARD */}

      <div className="mt-8 rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-6 sm:p-8">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#173f35] text-2xl font-semibold text-white">
            RK
          </div>

          <div className="flex-1">

            <h2 className="text-xl font-semibold text-[#173f35]">
              Raj Kumar
            </h2>

            <p className="mt-1 text-sm text-[#68736f]">
              Client since August 2026
            </p>

          </div>

          <button
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#ddd8ce] px-4 py-2.5 text-xs font-semibold text-[#173f35] hover:border-[#173f35]"
          >
            <Edit3 size={15} />
            Edit Profile
          </button>

        </div>


        {/* DETAILS */}

        <div className="mt-8 grid gap-4 border-t border-[#eee9df] pt-7 sm:grid-cols-2">

          <ProfileItem
            icon={<UserRound size={17} />}
            label="Full Name"
            value="Raj Kumar"
          />

          <ProfileItem
            icon={<Mail size={17} />}
            label="Email"
            value="raj@example.com"
          />

          <ProfileItem
            icon={<Phone size={17} />}
            label="Phone"
            value="+91 98765 43210"
          />

          <ProfileItem
            icon={<Building2 size={17} />}
            label="Business Name"
            value="Raj Kumar Enterprises"
          />

          <ProfileItem
            icon={<MapPin size={17} />}
            label="Address"
            value="Chennai, Tamil Nadu"
          />

        </div>

      </div>

    </div>
  );
}


function ProfileItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-[#f3efe7] p-4">

      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#173f35]">
          {icon}
        </div>

        <div>

          <p className="text-[10px] uppercase tracking-wide text-[#a09b91]">
            {label}
          </p>

          <p className="mt-1 text-xs font-semibold text-[#173f35]">
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}