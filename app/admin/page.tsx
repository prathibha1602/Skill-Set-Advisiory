"use client";

import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  ClipboardList,
  FileText,
  UserRound,
  UsersRound,
} from "lucide-react";

const stats = [
  {
    title: "Total Employees",
    value: "12",
    description: "Active employees",
    icon: UsersRound,
  },
  {
    title: "Total Clients",
    value: "48",
    description: "Active client accounts",
    icon: UserRound,
  },
  {
    title: "Pending Requests",
    value: "8",
    description: "Need attention",
    icon: ClipboardList,
  },
  {
    title: "Active Services",
    value: "31",
    description: "Currently in progress",
    icon: BriefcaseBusiness,
  },
];

const todaysRequests = [
  {
    id: 1,
    client: "Arun Kumar",
    service: "GST Registration",
    employee: "Priya",
    status: "In Progress",
    time: "09:30 AM",
  },
  {
    id: 2,
    client: "Meena Enterprises",
    service: "Income Tax Filing",
    employee: "Rahul",
    status: "Pending",
    time: "11:00 AM",
  },
  {
    id: 3,
    client: "Suresh & Co.",
    service: "Company Registration",
    employee: "Divya",
    status: "In Progress",
    time: "01:30 PM",
  },
  {
    id: 4,
    client: "Lakshmi Traders",
    service: "Accounting Services",
    employee: "Arun",
    status: "Pending",
    time: "03:00 PM",
  },
];

const recentActivity = [
  {
    title: "New client request received",
    client: "Meena Enterprises",
    time: "15 minutes ago",
  },
  {
    title: "Documents uploaded",
    client: "Arun Kumar",
    time: "42 minutes ago",
  },
  {
    title: "Service progress updated",
    client: "Suresh & Co.",
    time: "1 hour ago",
  },
  {
    title: "Client request completed",
    client: "Lakshmi Traders",
    time: "2 hours ago",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">

      {/* ========================================= */}
      {/* PAGE HEADER */}
      {/* ========================================= */}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a09b91]">
            Admin Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#173f35] sm:text-3xl">
            Good morning, Admin
          </h1>

          <p className="mt-2 text-sm text-[#68736f]">
            Here&apos;s what needs your attention today.
          </p>
        </div>

        <div className="rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] px-4 py-3">
          <p className="text-[11px] font-medium text-[#a09b91]">
            Today
          </p>

          <p className="mt-0.5 text-sm font-semibold text-[#173f35]">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

      </div>


      {/* ========================================= */}
      {/* STAT CARDS */}
      {/* ========================================= */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="
                rounded-3xl border border-[#ddd8ce]
                bg-[#fffdf8] p-5
                transition hover:-translate-y-0.5
                hover:shadow-lg hover:shadow-[#173f35]/5
              "
            >

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-xs font-medium text-[#8a918d]">
                    {stat.title}
                  </p>

                  <p className="mt-2 text-3xl font-semibold tracking-tight text-[#173f35]">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-[#a09b91]">
                    {stat.description}
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#173f35]">
                  <Icon size={20} strokeWidth={1.8} />
                </div>

              </div>

            </div>
          );
        })}

      </div>


      {/* ========================================= */}
      {/* TODAY'S CLIENT REQUESTS */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        {/* HEADER */}

        <div className="flex flex-col gap-3 border-b border-[#eee9df] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

          <div>

            <div className="flex items-center gap-2">

              <h2 className="text-base font-semibold text-[#173f35]">
                Today&apos;s Assigned Client Requests
              </h2>

              <span className="rounded-full bg-[#c47a5a]/10 px-2.5 py-1 text-[10px] font-bold text-[#c47a5a]">
                {todaysRequests.length}
              </span>

            </div>

            <p className="mt-1 text-xs text-[#8a918d]">
              Client requests assigned to employees for today.
            </p>

          </div>

          <Link
            href="/admin/client-requests"
            className="
              inline-flex items-center gap-2
              text-xs font-semibold
              text-[#c47a5a]
              transition hover:text-[#173f35]
            "
          >
            View all requests
            <ArrowRight size={14} />
          </Link>

        </div>


        {/* REQUEST LIST */}

        <div className="divide-y divide-[#eee9df]">

          {todaysRequests.map((request) => (

            <div
              key={request.id}
              className="
                flex flex-col gap-4
                p-5 transition
                hover:bg-[#faf7f1]
                sm:flex-row sm:items-center
                sm:justify-between sm:p-6
              "
            >

              {/* CLIENT + SERVICE */}

              <div className="flex items-start gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                  <FileText size={18} strokeWidth={1.8} />
                </div>

                <div>

                  <p className="text-sm font-semibold text-[#173f35]">
                    {request.client}
                  </p>

                  <p className="mt-1 text-xs text-[#68736f]">
                    {request.service}
                  </p>

                </div>

              </div>


              {/* EMPLOYEE */}

              <div className="min-w-[130px]">

                <p className="text-[10px] font-medium uppercase tracking-wider text-[#a09b91]">
                  Assigned to
                </p>

                <div className="mt-1 flex items-center gap-2">

                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#173f35] text-[10px] font-bold text-white">
                    {request.employee.charAt(0)}
                  </div>

                  <p className="text-xs font-semibold text-[#26322f]">
                    {request.employee}
                  </p>

                </div>

              </div>


              {/* TIME */}

              <div className="flex items-center gap-2 text-xs text-[#68736f]">

                <Clock3 size={15} />

                {request.time}

              </div>


              {/* STATUS */}

              <div>

                {request.status === "In Progress" ? (

                  <span className="
                    inline-flex items-center gap-1.5
                    rounded-full bg-[#173f35]/10
                    px-3 py-1.5
                    text-[10px] font-bold
                    text-[#173f35]
                  ">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#173f35]" />
                    In Progress
                  </span>

                ) : (

                  <span className="
                    inline-flex items-center gap-1.5
                    rounded-full bg-[#c47a5a]/10
                    px-3 py-1.5
                    text-[10px] font-bold
                    text-[#c47a5a]
                  ">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c47a5a]" />
                    Pending
                  </span>

                )}

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ========================================= */}
      {/* BOTTOM SECTION */}
      {/* ========================================= */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* ========================================= */}
        {/* REQUEST SUMMARY */}
        {/* ========================================= */}

        <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-6">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-base font-semibold text-[#173f35]">
                Request Overview
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Current client request status.
              </p>

            </div>

            <ClipboardList
              size={21}
              className="text-[#c47a5a]"
            />

          </div>


          <div className="mt-6 space-y-5">

            <div>

              <div className="mb-2 flex items-center justify-between">

                <span className="text-xs font-medium text-[#68736f]">
                  Pending
                </span>

                <span className="text-xs font-semibold text-[#173f35]">
                  8
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">
                <div
                  className="h-full rounded-full bg-[#c47a5a]"
                  style={{ width: "26%" }}
                />
              </div>

            </div>


            <div>

              <div className="mb-2 flex items-center justify-between">

                <span className="text-xs font-medium text-[#68736f]">
                  In Progress
                </span>

                <span className="text-xs font-semibold text-[#173f35]">
                  17
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">
                <div
                  className="h-full rounded-full bg-[#173f35]"
                  style={{ width: "55%" }}
                />
              </div>

            </div>


            <div>

              <div className="mb-2 flex items-center justify-between">

                <span className="text-xs font-medium text-[#68736f]">
                  Completed
                </span>

                <span className="text-xs font-semibold text-[#173f35]">
                  14
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">
                <div
                  className="h-full rounded-full bg-[#8b9b91]"
                  style={{ width: "45%" }}
                />
              </div>

            </div>

          </div>

        </section>


        {/* ========================================= */}
        {/* RECENT ACTIVITY */}
        {/* ========================================= */}

        <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-6">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-base font-semibold text-[#173f35]">
                Recent Activity
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Latest activity from clients and employees.
              </p>

            </div>

            <CheckCircle2
              size={21}
              className="text-[#173f35]"
            />

          </div>


          <div className="mt-5 space-y-1">

            {recentActivity.map((activity, index) => (

              <div
                key={index}
                className="
                  flex gap-3 rounded-2xl
                  p-3 transition
                  hover:bg-[#f8f5ef]
                "
              >

                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f3efe7]">
                  <span className="h-2 w-2 rounded-full bg-[#c47a5a]" />
                </div>

                <div className="min-w-0">

                  <p className="text-xs font-semibold text-[#26322f]">
                    {activity.title}
                  </p>

                  <p className="mt-1 text-[11px] text-[#68736f]">
                    {activity.client}
                  </p>

                  <p className="mt-1 text-[10px] text-[#a09b91]">
                    {activity.time}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

    </div>
  );
}