
"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Edit3,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Save,
  UserRound,
  X,
} from "lucide-react";

export default function EmployeeProfilePage() {
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("Yamini Parthiban");
  const [email, setEmail] = useState("yamini@skillsetadvisory.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [location, setLocation] = useState("Chennai, Tamil Nadu");

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setEditing(false);
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  return (
    <div className="space-y-7">

      {/* ========================================= */}
      {/* HEADER */}
      {/* ========================================= */}

      <section>
        <p className="text-sm font-medium text-[#c47a5a]">
          Employee Portal
        </p>

        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#173f35]">
          My Profile
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Manage your personal information and employee account details.
        </p>
      </section>


      {/* ========================================= */}
      {/* SUCCESS MESSAGE */}
      {/* ========================================= */}

      {saved && (
        <div
          className="
            flex items-center gap-3
            rounded-2xl border border-[#cfe0d4]
            bg-[#e8f1eb] px-5 py-4
            text-sm text-[#35634f]
          "
        >
          <CheckCircle2 size={19} />

          <span className="font-medium">
            Your profile has been updated successfully.
          </span>
        </div>
      )}


      {/* ========================================= */}
      {/* PROFILE CARD */}
      {/* ========================================= */}

      <section
        className="
          overflow-hidden rounded-3xl
          border border-[#e3ded4]
          bg-[#fffdf8]
          shadow-sm shadow-[#173f35]/5
        "
      >

        {/* PROFILE HEADER */}

        <div
          className="
            bg-[#173f35]
            px-6 py-7
            sm:px-8
          "
        >

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              {/* AVATAR */}

              <div
                className="
                  flex h-16 w-16 shrink-0
                  items-center justify-center
                  rounded-2xl
                  bg-[#fffdf8]
                  text-xl font-bold
                  text-[#173f35]
                "
              >
                YP
              </div>


              {/* NAME */}

              <div>

                <h2 className="text-xl font-semibold text-white">
                  {name}
                </h2>

                <p className="mt-1 text-xs text-white/65">
                  Senior Advisory Executive
                </p>

              </div>

            </div>


            {/* EDIT BUTTON */}

            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="
                  inline-flex items-center
                  justify-center gap-2
                  rounded-xl
                  bg-white/10
                  px-4 py-2.5
                  text-xs font-semibold
                  text-white
                  transition
                  hover:bg-white/20
                "
              >
                <Edit3 size={16} />
                Edit Profile
              </button>
            )}

          </div>

        </div>


        {/* PROFILE INFORMATION */}

        <div className="p-6 sm:p-8">

          <div className="grid gap-6 md:grid-cols-2">

            {/* FULL NAME */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#173f35]">
                Full Name
              </label>

              <div className="relative">

                <UserRound
                  size={17}
                  className="
                    absolute left-4 top-1/2
                    -translate-y-1/2
                    text-[#8a918d]
                  "
                />

                <input
                  value={name}
                  disabled={!editing}
                  onChange={(e) => setName(e.target.value)}
                  className={`
                    w-full rounded-2xl
                    border border-[#ddd8ce]
                    py-3 pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    ${
                      editing
                        ? "bg-[#f8f5ef] focus:border-[#173f35]"
                        : "bg-[#fdfbf6]"
                    }
                  `}
                />

              </div>

            </div>


            {/* EMAIL */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#173f35]">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={17}
                  className="
                    absolute left-4 top-1/2
                    -translate-y-1/2
                    text-[#8a918d]
                  "
                />

                <input
                  value={email}
                  disabled={!editing}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`
                    w-full rounded-2xl
                    border border-[#ddd8ce]
                    py-3 pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    ${
                      editing
                        ? "bg-[#f8f5ef] focus:border-[#173f35]"
                        : "bg-[#fdfbf6]"
                    }
                  `}
                />

              </div>

            </div>


            {/* PHONE */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#173f35]">
                Phone Number
              </label>

              <div className="relative">

                <Phone
                  size={17}
                  className="
                    absolute left-4 top-1/2
                    -translate-y-1/2
                    text-[#8a918d]
                  "
                />

                <input
                  value={phone}
                  disabled={!editing}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`
                    w-full rounded-2xl
                    border border-[#ddd8ce]
                    py-3 pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    ${
                      editing
                        ? "bg-[#f8f5ef] focus:border-[#173f35]"
                        : "bg-[#fdfbf6]"
                    }
                  `}
                />

              </div>

            </div>


            {/* LOCATION */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-[#173f35]">
                Location
              </label>

              <div className="relative">

                <MapPin
                  size={17}
                  className="
                    absolute left-4 top-1/2
                    -translate-y-1/2
                    text-[#8a918d]
                  "
                />

                <input
                  value={location}
                  disabled={!editing}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`
                    w-full rounded-2xl
                    border border-[#ddd8ce]
                    py-3 pl-11 pr-4
                    text-sm text-[#26322f]
                    outline-none
                    ${
                      editing
                        ? "bg-[#f8f5ef] focus:border-[#173f35]"
                        : "bg-[#fdfbf6]"
                    }
                  `}
                />

              </div>

            </div>

          </div>


          {/* SAVE / CANCEL */}

          {editing && (

            <div className="mt-7 flex flex-col gap-3 border-t border-[#eee9df] pt-6 sm:flex-row sm:justify-end">

              <button
                onClick={() => setEditing(false)}
                className="
                  inline-flex items-center
                  justify-center gap-2
                  rounded-xl
                  border border-[#ddd8ce]
                  px-5 py-3
                  text-xs font-semibold
                  text-[#68736f]
                  hover:bg-[#f3efe7]
                "
              >
                <X size={16} />
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="
                  inline-flex items-center
                  justify-center gap-2
                  rounded-xl
                  bg-[#173f35]
                  px-5 py-3
                  text-xs font-semibold
                  text-white
                  transition
                  hover:bg-[#24584b]
                "
              >
                <Save size={16} />
                Save Changes
              </button>

            </div>

          )}

        </div>

      </section>


      {/* ========================================= */}
      {/* EMPLOYMENT INFORMATION */}
      {/* ========================================= */}

      <section
        className="
          rounded-3xl
          border border-[#e3ded4]
          bg-[#fffdf8]
          p-6
          shadow-sm shadow-[#173f35]/5
          sm:p-8
        "
      >

        <div className="mb-6">

          <h2 className="text-lg font-semibold text-[#173f35]">
            Employment Information
          </h2>

          <p className="mt-1 text-xs text-[#8a918d]">
            Your role and employment details at Skillset Advisory.
          </p>

        </div>


        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* ROLE */}

          <div className="rounded-2xl bg-[#f8f5ef] p-4">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-xl bg-[#173f35]
                  text-white
                "
              >
                <BriefcaseBusiness size={18} />
              </div>

              <div>

                <p className="text-[10px] text-[#8a918d]">
                  Role
                </p>

                <p className="mt-1 text-sm font-semibold text-[#26322f]">
                  Advisory Executive
                </p>

              </div>

            </div>

          </div>


          {/* JOINING DATE */}

          <div className="rounded-2xl bg-[#f8f5ef] p-4">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-xl bg-[#f3efe7]
                  text-[#c47a5a]
                "
              >
                <CalendarDays size={18} />
              </div>

              <div>

                <p className="text-[10px] text-[#8a918d]">
                  Joining Date
                </p>

                <p className="mt-1 text-sm font-semibold text-[#26322f]">
                  15 June 2025
                </p>

              </div>

            </div>

          </div>


          {/* STATUS */}

          <div className="rounded-2xl bg-[#f8f5ef] p-4">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-xl bg-[#e8f1eb]
                  text-[#35634f]
                "
              >
                <CheckCircle2 size={18} />
              </div>

              <div>

                <p className="text-[10px] text-[#8a918d]">
                  Employment Status
                </p>

                <p className="mt-1 text-sm font-semibold text-[#35634f]">
                  Active
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* SECURITY */}
      {/* ========================================= */}

      <section
        className="
          rounded-3xl
          border border-[#e3ded4]
          bg-[#fffdf8]
          p-6
          shadow-sm shadow-[#173f35]/5
          sm:p-8
        "
      >

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">

            <div
              className="
                flex h-11 w-11 items-center justify-center
                rounded-2xl bg-[#f3efe7]
                text-[#173f35]
              "
            >
              <LockKeyhole size={20} />
            </div>

            <div>

              <h2 className="text-sm font-semibold text-[#173f35]">
                Account Security
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Keep your employee account secure by changing your password
                regularly.
              </p>

            </div>

          </div>


          <button
            className="
              rounded-xl
              border border-[#ddd8ce]
              px-4 py-2.5
              text-xs font-semibold
              text-[#173f35]
              transition
              hover:bg-[#f3efe7]
            "
          >
            Change Password
          </button>

        </div>

      </section>

    </div>
  );
}
