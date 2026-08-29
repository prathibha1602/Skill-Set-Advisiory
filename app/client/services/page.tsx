"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Search,
  UserRound,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    name: "GST Registration",
    category: "Business Registration",
    progress: 75,
    status: "In Progress",
    employee: "Priya S.",
    started: "20 Aug 2026",
    expected: "02 Sep 2026",
  },
  {
    name: "Income Tax Filing",
    category: "Tax Services",
    progress: 45,
    status: "In Progress",
    employee: "Arun K.",
    started: "24 Aug 2026",
    expected: "10 Sep 2026",
  },
  {
    name: "Accounting & Bookkeeping",
    category: "Accounting",
    progress: 90,
    status: "Almost Complete",
    employee: "Meena R.",
    started: "10 Aug 2026",
    expected: "31 Aug 2026",
  },
  {
    name: "Business Consultation",
    category: "Consultation",
    progress: 100,
    status: "Completed",
    employee: "Rahul M.",
    started: "05 Aug 2026",
    expected: "08 Aug 2026",
  },
];

const filters = ["All", "In Progress", "Completed"];

export default function MyServicesPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredServices = services.filter((service) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Completed" && service.progress === 100) ||
      (activeFilter === "In Progress" && service.progress < 100);

    const matchesSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.category.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl">

      {/* HEADER */}

      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c47a5a]">
          Services
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#173f35] sm:text-4xl">
          My Services
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Track the progress of your services and view your assigned advisor.
        </p>
      </div>


      {/* SUMMARY */}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">

        <SummaryCard
          icon={<Clock3 size={20} />}
          number="03"
          label="Active Services"
        />

        <SummaryCard
          icon={<CheckCircle2 size={20} />}
          number="01"
          label="Completed Services"
        />

        <SummaryCard
          icon={<FileText size={20} />}
          number="05"
          label="Pending Documents"
        />

      </div>


      {/* SEARCH + FILTER */}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="relative w-full sm:max-w-sm">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
          />

          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] py-3 pl-11 pr-4 text-sm text-[#173f35] outline-none placeholder:text-[#aaa59b] focus:border-[#173f35]"
          />

        </div>


        <div className="flex w-fit rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] p-1">

          {filters.map((filter) => (

            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`
                rounded-xl px-4 py-2 text-xs font-semibold transition
                ${
                  activeFilter === filter
                    ? "bg-[#173f35] text-white"
                    : "text-[#68736f] hover:text-[#173f35]"
                }
              `}
            >
              {filter}
            </button>

          ))}

        </div>

      </div>


      {/* SERVICES */}

      <div className="mt-6 space-y-4">

        {filteredServices.map((service) => (

          <div
            key={service.name}
            className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5 transition hover:shadow-lg hover:shadow-[#173f35]/5 sm:p-6"
          >

            {/* SERVICE HEADER */}

            <div className="flex gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#173f35]/10 text-[#173f35]">
                <FileText size={21} />
              </div>

              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-2">

                  <h2 className="text-base font-semibold text-[#173f35]">
                    {service.name}
                  </h2>

                  <span
                    className={`
                      rounded-full px-3 py-1 text-[10px] font-semibold
                      ${
                        service.progress === 100
                          ? "bg-[#6f8f83]/10 text-[#4f8068]"
                          : "bg-[#c47a5a]/10 text-[#c47a5a]"
                      }
                    `}
                  >
                    {service.status}
                  </span>

                </div>

                <p className="mt-1 text-xs text-[#a09b91]">
                  {service.category}
                </p>

              </div>

            </div>


            {/* PROGRESS */}

            <div className="mt-7">

              <div className="mb-2 flex items-center justify-between">

                <span className="text-xs font-medium text-[#8a918d]">
                  Service Progress
                </span>

                <span className="text-sm font-bold text-[#173f35]">
                  {service.progress}%
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">

                <div
                  className="h-full rounded-full bg-[#173f35]"
                  style={{
                    width: `${service.progress}%`,
                  }}
                />

              </div>

            </div>


            {/* DETAILS */}

            <div className="mt-6 grid gap-4 border-t border-[#eee9df] pt-5 sm:grid-cols-3">

              <Detail
                icon={<UserRound size={16} />}
                label="Assigned Advisor"
                value={service.employee}
              />

              <Detail
                icon={<CalendarDays size={16} />}
                label="Started"
                value={service.started}
              />

              <Detail
                icon={<CalendarDays size={16} />}
                label="Expected Completion"
                value={service.expected}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}


function SummaryCard({
  icon,
  number,
  label,
}: {
  icon: React.ReactNode;
  number: string;
  label: string;
}) {
  return (
    <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

      <div className="flex items-center gap-4">

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#173f35]/10 text-[#173f35]">
          {icon}
        </div>

        <div>

          <p className="text-2xl font-semibold text-[#173f35]">
            {number}
          </p>

          <p className="mt-0.5 text-xs text-[#68736f]">
            {label}
          </p>

        </div>

      </div>

    </div>
  );
}


function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3efe7] text-[#68736f]">
        {icon}
      </div>

      <div>

        <p className="text-[10px] uppercase tracking-wide text-[#a09b91]">
          {label}
        </p>

        <p className="mt-0.5 text-xs font-semibold text-[#173f35]">
          {value}
        </p>

      </div>

    </div>
  );
}