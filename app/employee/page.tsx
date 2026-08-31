
"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Users,
  AlertCircle,
  BriefcaseBusiness,
} from "lucide-react";

const stats = [
  {
    title: "My Clients",
    value: "12",
    description: "Active clients",
    icon: Users,
  },
  {
    title: "Client Requests",
    value: "05",
    description: "Waiting for action",
    icon: AlertCircle,
  },
  {
    title: "Documents",
    value: "08",
    description: "Need your review",
    icon: FileText,
  },
  {
    title: "Appointments",
    value: "03",
    description: "Upcoming",
    icon: CalendarDays,
  },
];

const clients = [
  {
    name: "Arun Kumar",
    service: "GST Registration",
    progress: 75,
    status: "In Progress",
    initials: "AK",
  },
  {
    name: "Priya Sharma",
    service: "Income Tax Filing",
    progress: 50,
    status: "In Progress",
    initials: "PS",
  },
  {
    name: "Rahul Enterprises",
    service: "Business Registration",
    progress: 90,
    status: "Almost Complete",
    initials: "RE",
  },
];

const requests = [
  {
    client: "Meena Raj",
    service: "GST Registration",
    time: "2 hours ago",
  },
  {
    client: "Suresh Kumar",
    service: "Income Tax Filing",
    time: "5 hours ago",
  },
  {
    client: "Lakshmi Traders",
    service: "Business Registration",
    time: "Yesterday",
  },
];

const appointments = [
  {
    client: "Arun Kumar",
    date: "Today",
    time: "11:30 AM",
    type: "GST Consultation",
  },
  {
    client: "Priya Sharma",
    date: "Tomorrow",
    time: "02:00 PM",
    type: "Tax Consultation",
  },
  {
    client: "Rahul Enterprises",
    date: "02 Sep",
    time: "04:30 PM",
    type: "Business Consultation",
  },
];

export default function EmployeeDashboard() {
  return (
    <div className="space-y-8">

      {/* ========================================= */}
      {/* WELCOME */}
      {/* ========================================= */}

      <section>
        <p className="text-sm font-medium text-[#c47a5a]">
          Good morning
        </p>

        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#173f35]">
          Welcome back, Employee
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Here's an overview of your assigned clients, pending requests,
          documents and upcoming appointments.
        </p>
      </section>


      {/* ========================================= */}
      {/* STAT CARDS */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="
                rounded-3xl border border-[#e3ded4]
                bg-[#fffdf8] p-5
                shadow-sm shadow-[#173f35]/5
              "
            >

              <div className="flex items-start justify-between">

                <div
                  className="
                    flex h-11 w-11 items-center
                    justify-center rounded-2xl
                    bg-[#f3efe7] text-[#173f35]
                  "
                >
                  <Icon size={21} strokeWidth={1.8} />
                </div>

              </div>

              <div className="mt-5">

                <p className="text-2xl font-semibold text-[#173f35]">
                  {stat.value}
                </p>

                <p className="mt-1 text-sm font-semibold text-[#26322f]">
                  {stat.title}
                </p>

                <p className="mt-1 text-xs text-[#8a918d]">
                  {stat.description}
                </p>

              </div>

            </div>
          );
        })}

      </section>


      {/* ========================================= */}
      {/* MAIN GRID */}
      {/* ========================================= */}

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

        {/* ========================================= */}
        {/* MY CLIENTS */}
        {/* ========================================= */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] shadow-sm
            shadow-[#173f35]/5
          "
        >

          <div
            className="
              flex items-center justify-between
              border-b border-[#eee9df]
              px-6 py-5
            "
          >

            <div>

              <h2 className="text-base font-semibold text-[#173f35]">
                My Clients
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Recently active clients
              </p>

            </div>

            <Link
              href="/employee/clients"
              className="
                inline-flex items-center gap-1.5
                text-xs font-semibold
                text-[#c47a5a]
                hover:text-[#173f35]
              "
            >
              View all
              <ArrowRight size={14} />
            </Link>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {clients.map((client) => (

              <div
                key={client.name}
                className="px-6 py-5"
              >

                <div className="flex items-center justify-between gap-4">

                  <div className="flex min-w-0 items-center gap-3">

                    <div
                      className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-xl bg-[#173f35]
                        text-xs font-bold text-white
                      "
                    >
                      {client.initials}
                    </div>

                    <div className="min-w-0">

                      <p className="truncate text-sm font-semibold text-[#26322f]">
                        {client.name}
                      </p>

                      <p className="mt-0.5 truncate text-xs text-[#8a918d]">
                        {client.service}
                      </p>

                    </div>

                  </div>


                  <span
                    className="
                      hidden rounded-full
                      bg-[#f3efe7]
                      px-3 py-1
                      text-[10px] font-semibold
                      text-[#68736f]
                      sm:block
                    "
                  >
                    {client.status}
                  </span>

                </div>


                {/* PROGRESS */}

                <div className="mt-4">

                  <div className="mb-2 flex items-center justify-between">

                    <span className="text-[11px] text-[#8a918d]">
                      Service progress
                    </span>

                    <span className="text-[11px] font-semibold text-[#173f35]">
                      {client.progress}%
                    </span>

                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">

                    <div
                      className="h-full rounded-full bg-[#173f35] transition-all"
                      style={{
                        width: `${client.progress}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* ========================================= */}
        {/* CLIENT REQUESTS */}
        {/* ========================================= */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] shadow-sm
            shadow-[#173f35]/5
          "
        >

          <div
            className="
              flex items-center justify-between
              border-b border-[#eee9df]
              px-6 py-5
            "
          >

            <div>

              <h2 className="text-base font-semibold text-[#173f35]">
                Client Requests
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Requests waiting for your action
              </p>

            </div>

            <Link
              href="/employee/requests"
              className="
                inline-flex items-center gap-1.5
                text-xs font-semibold
                text-[#c47a5a]
                hover:text-[#173f35]
              "
            >
              View all
              <ArrowRight size={14} />
            </Link>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {requests.map((request) => (

              <div
                key={`${request.client}-${request.service}`}
                className="
                  flex items-center justify-between
                  gap-4 px-6 py-5
                "
              >

                <div className="flex min-w-0 items-center gap-3">

                  <div
                    className="
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-xl bg-[#f3efe7]
                      text-[#c47a5a]
                    "
                  >
                    <FileText size={17} />
                  </div>

                  <div className="min-w-0">

                    <p className="truncate text-sm font-semibold text-[#26322f]">
                      {request.client}
                    </p>

                    <p className="truncate text-xs text-[#8a918d]">
                      {request.service}
                    </p>

                  </div>

                </div>


                <div className="hidden shrink-0 text-right sm:block">

                  <p className="text-[10px] text-[#8a918d]">
                    {request.time}
                  </p>

                  <span className="mt-1 inline-block text-[10px] font-semibold text-[#c47a5a]">
                    Pending
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* BOTTOM GRID */}
      {/* ========================================= */}

      <section className="grid gap-6 lg:grid-cols-2">

        {/* ========================================= */}
        {/* UPCOMING APPOINTMENTS */}
        {/* ========================================= */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] shadow-sm
            shadow-[#173f35]/5
          "
        >

          <div
            className="
              flex items-center justify-between
              border-b border-[#eee9df]
              px-6 py-5
            "
          >

            <div>

              <h2 className="text-base font-semibold text-[#173f35]">
                Upcoming Appointments
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Your next client meetings
              </p>

            </div>

            <Link
              href="/employee/appointments"
              className="
                inline-flex items-center gap-1.5
                text-xs font-semibold
                text-[#c47a5a]
                hover:text-[#173f35]
              "
            >
              View calendar
              <ArrowRight size={14} />
            </Link>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {appointments.map((appointment) => (

              <div
                key={`${appointment.client}-${appointment.date}`}
                className="flex items-center gap-4 px-6 py-5"
              >

                <div
                  className="
                    flex h-11 w-11 shrink-0
                    flex-col items-center
                    justify-center rounded-xl
                    bg-[#173f35] text-white
                  "
                >

                  <CalendarDays size={16} />

                </div>


                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-semibold text-[#26322f]">
                    {appointment.client}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-[#8a918d]">
                    {appointment.type}
                  </p>

                </div>


                <div className="shrink-0 text-right">

                  <p className="text-xs font-semibold text-[#173f35]">
                    {appointment.date}
                  </p>

                  <p className="mt-1 text-[10px] text-[#8a918d]">
                    {appointment.time}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* ========================================= */}
        {/* TODAY'S WORK */}
        {/* ========================================= */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] shadow-sm
            shadow-[#173f35]/5
          "
        >

          <div className="border-b border-[#eee9df] px-6 py-5">

            <h2 className="text-base font-semibold text-[#173f35]">
              Today's Work
            </h2>

            <p className="mt-1 text-xs text-[#8a918d]">
              Keep track of your priorities
            </p>

          </div>


          <div className="space-y-1 p-4">

            {/* TASK 1 */}

            <div
              className="
                flex items-center gap-4
                rounded-2xl px-3 py-4
                hover:bg-[#f8f5ef]
              "
            >

              <div
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-xl bg-[#f3efe7]
                  text-[#173f35]
                "
              >
                <Clock3 size={17} />
              </div>

              <div className="flex-1">

                <p className="text-sm font-semibold text-[#26322f]">
                  Review pending documents
                </p>

                <p className="mt-1 text-xs text-[#8a918d]">
                  8 documents require your attention
                </p>

              </div>

              <Link
                href="/employee/documents"
                className="
                  text-xs font-semibold
                  text-[#c47a5a]
                  hover:text-[#173f35]
                "
              >
                Review
              </Link>

            </div>


            {/* TASK 2 */}

            <div
              className="
                flex items-center gap-4
                rounded-2xl px-3 py-4
                hover:bg-[#f8f5ef]
              "
            >

              <div
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-xl bg-[#f3efe7]
                  text-[#173f35]
                "
              >
                <BriefcaseBusiness size={17} />
              </div>

              <div className="flex-1">

                <p className="text-sm font-semibold text-[#26322f]">
                  Update service progress
                </p>

                <p className="mt-1 text-xs text-[#8a918d]">
                  4 services need progress updates
                </p>

              </div>

              <Link
                href="/employee/progress"
                className="
                  text-xs font-semibold
                  text-[#c47a5a]
                  hover:text-[#173f35]
                "
              >
                Update
              </Link>

            </div>


            {/* TASK 3 */}

            <div
              className="
                flex items-center gap-4
                rounded-2xl px-3 py-4
                hover:bg-[#f8f5ef]
              "
            >

              <div
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-xl bg-[#f3efe7]
                  text-[#173f35]
                "
              >
                <CheckCircle2 size={17} />
              </div>

              <div className="flex-1">

                <p className="text-sm font-semibold text-[#26322f]">
                  Complete today's appointments
                </p>

                <p className="mt-1 text-xs text-[#8a918d]">
                  1 appointment scheduled today
                </p>

              </div>

              <Link
                href="/employee/appointments"
                className="
                  text-xs font-semibold
                  text-[#c47a5a]
                  hover:text-[#173f35]
                "
              >
                View
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
