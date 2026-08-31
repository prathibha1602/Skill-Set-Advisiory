"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Search,
  UserRound,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const clients = [
  {
    id: "CLT001",
    name: "Arun Kumar",
    email: "arun.kumar@gmail.com",
    phone: "+91 98765 43210",
    service: "GST Registration",
    progress: 75,
    status: "In Progress",
    joined: "12 Aug 2026",
    initials: "AK",
  },
  {
    id: "CLT002",
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    phone: "+91 98765 12345",
    service: "Income Tax Filing",
    progress: 50,
    status: "In Progress",
    joined: "15 Aug 2026",
    initials: "PS",
  },
  {
    id: "CLT003",
    name: "Rahul Enterprises",
    email: "rahul@rahulenterprises.com",
    phone: "+91 98432 11122",
    service: "Business Registration",
    progress: 90,
    status: "Almost Complete",
    joined: "05 Aug 2026",
    initials: "RE",
  },
  {
    id: "CLT004",
    name: "Meena Raj",
    email: "meena.raj@gmail.com",
    phone: "+91 97987 45678",
    service: "GST Registration",
    progress: 25,
    status: "Started",
    joined: "20 Aug 2026",
    initials: "MR",
  },
  {
    id: "CLT005",
    name: "Suresh Kumar",
    email: "suresh.kumar@gmail.com",
    phone: "+91 97890 33445",
    service: "Income Tax Filing",
    progress: 100,
    status: "Completed",
    joined: "02 Aug 2026",
    initials: "SK",
  },
  {
    id: "CLT006",
    name: "Lakshmi Traders",
    email: "lakshmi.traders@gmail.com",
    phone: "+91 99621 77889",
    service: "Business Registration",
    progress: 60,
    status: "In Progress",
    joined: "10 Aug 2026",
    initials: "LT",
  },
];

export default function MyClientsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredClients = clients.filter((client) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      client.name.toLowerCase().includes(searchValue) ||
      client.email.toLowerCase().includes(searchValue) ||
      client.service.toLowerCase().includes(searchValue) ||
      client.id.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" || client.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalClients = clients.length;

  const activeServices = clients.filter(
    (client) => client.status !== "Completed"
  ).length;

  const completedClients = clients.filter(
    (client) => client.status === "Completed"
  ).length;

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
          My Clients
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#68736f]">
          View and manage the clients assigned to you and track their
          service progress.
        </p>
      </section>


      {/* ========================================= */}
      {/* SUMMARY */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-3">

        {/* TOTAL CLIENTS */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] p-5 shadow-sm
            shadow-[#173f35]/5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-11 w-11 items-center
                justify-center rounded-2xl
                bg-[#f3efe7] text-[#173f35]
              "
            >
              <UserRound size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                {totalClients}
              </p>

              <p className="text-xs text-[#8a918d]">
                Total Clients
              </p>

            </div>

          </div>
        </div>


        {/* ACTIVE SERVICES */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] p-5 shadow-sm
            shadow-[#173f35]/5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-11 w-11 items-center
                justify-center rounded-2xl
                bg-[#f3efe7] text-[#173f35]
              "
            >
              <Clock3 size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                {activeServices}
              </p>

              <p className="text-xs text-[#8a918d]">
                Active Services
              </p>

            </div>

          </div>
        </div>


        {/* COMPLETED */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] p-5 shadow-sm
            shadow-[#173f35]/5
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                flex h-11 w-11 items-center
                justify-center rounded-2xl
                bg-[#f3efe7] text-[#173f35]
              "
            >
              <CheckCircle2 size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                {completedClients}
              </p>

              <p className="text-xs text-[#8a918d]">
                Completed
              </p>

            </div>

          </div>
        </div>

      </section>


      {/* ========================================= */}
      {/* SEARCH + FILTER */}
      {/* ========================================= */}

      <section
        className="
          flex flex-col gap-4
          rounded-3xl border border-[#e3ded4]
          bg-[#fffdf8] p-4
          shadow-sm shadow-[#173f35]/5
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >

        {/* SEARCH */}

        <div className="relative flex-1">

          <Search
            size={18}
            className="
              absolute left-4 top-1/2
              -translate-y-1/2
              text-[#8a918d]
            "
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clients or services..."
            className="
              w-full rounded-2xl
              border border-[#ddd8ce]
              bg-[#f8f5ef]
              py-3 pl-11 pr-4
              text-sm text-[#26322f]
              outline-none
              transition
              placeholder:text-[#a09b91]
              focus:border-[#173f35]
              focus:bg-[#fffdf8]
            "
          />

        </div>


        {/* FILTER */}

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="
            rounded-2xl
            border border-[#ddd8ce]
            bg-[#f8f5ef]
            px-4 py-3
            text-sm text-[#68736f]
            outline-none
            focus:border-[#173f35]
          "
        >
          <option value="All">All Status</option>
          <option value="Started">Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Almost Complete">Almost Complete</option>
          <option value="Completed">Completed</option>
        </select>

      </section>


      {/* ========================================= */}
      {/* CLIENT LIST */}
      {/* ========================================= */}

      <section
        className="
          overflow-hidden rounded-3xl
          border border-[#e3ded4]
          bg-[#fffdf8]
          shadow-sm shadow-[#173f35]/5
        "
      >

        {/* TABLE HEADER */}

        <div
          className="
            hidden border-b border-[#eee9df]
            bg-[#f8f5ef]
            px-6 py-4
            text-[10px] font-bold uppercase
            tracking-[0.15em] text-[#a09b91]
            md:grid md:grid-cols-[1.5fr_1.2fr_1fr_1fr_auto]
            md:items-center md:gap-4
          "
        >
          <span>Client</span>
          <span>Service</span>
          <span>Progress</span>
          <span>Status</span>
          <span>Action</span>
        </div>


        {/* CLIENTS */}

        <div className="divide-y divide-[#eee9df]">

          {filteredClients.length === 0 ? (

            <div className="px-6 py-14 text-center">

              <Search
                size={30}
                className="mx-auto text-[#a09b91]"
              />

              <p className="mt-3 text-sm font-semibold text-[#173f35]">
                No clients found
              </p>

              <p className="mt-1 text-xs text-[#8a918d]">
                Try changing your search or filter.
              </p>

            </div>

          ) : (

            filteredClients.map((client) => (

              <div
                key={client.id}
                className="
                  grid gap-4 px-6 py-5
                  transition hover:bg-[#fdfaf4]
                  md:grid-cols-[1.5fr_1.2fr_1fr_1fr_auto]
                  md:items-center
                "
              >

                {/* CLIENT */}

                <div className="flex items-center gap-3">

                  <div
                    className="
                      flex h-11 w-11 shrink-0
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

                    <p className="truncate text-xs text-[#8a918d]">
                      {client.email}
                    </p>

                    <p className="mt-0.5 text-[10px] text-[#a09b91]">
                      {client.id}
                    </p>

                  </div>

                </div>


                {/* SERVICE */}

                <div>

                  <div className="flex items-center gap-2">

                    <BriefcaseBusiness
                      size={15}
                      className="text-[#c47a5a]"
                    />

                    <p className="text-sm font-medium text-[#26322f]">
                      {client.service}
                    </p>

                  </div>

                  <p className="mt-1 text-[10px] text-[#a09b91]">
                    Joined {client.joined}
                  </p>

                </div>


                {/* PROGRESS */}

                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <span className="text-[10px] text-[#8a918d]">
                      Progress
                    </span>

                    <span className="text-[10px] font-bold text-[#173f35]">
                      {client.progress}%
                    </span>

                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">

                    <div
                      className="h-full rounded-full bg-[#173f35]"
                      style={{
                        width: `${client.progress}%`,
                      }}
                    />

                  </div>

                </div>


                {/* STATUS */}

                <div>

                  <span
                    className={`
                      inline-flex rounded-full
                      px-3 py-1.5
                      text-[10px] font-semibold
                      ${
                        client.status === "Completed"
                          ? "bg-[#e8f1eb] text-[#35634f]"
                          : client.status === "Almost Complete"
                          ? "bg-[#f8eee8] text-[#a85f43]"
                          : "bg-[#f3efe7] text-[#68736f]"
                      }
                    `}
                  >
                    {client.status}
                  </span>

                </div>


                {/* ACTION */}

                <div>

                  <Link
                    href={`/employee/clients/${client.id}`}
                    className="
                      inline-flex items-center
                      gap-1.5 rounded-xl
                      bg-[#173f35]
                      px-4 py-2.5
                      text-xs font-semibold
                      text-white
                      transition
                      hover:bg-[#24584b]
                    "
                  >
                    View Client
                    <ArrowRight size={14} />
                  </Link>

                </div>

              </div>

            ))

          )}

        </div>

      </section>

    </div>
  );
}