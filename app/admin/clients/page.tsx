"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserRound,
  BriefcaseBusiness,
  ChevronRight,
  CheckCircle2,
  Clock3,
  UserPlus,
} from "lucide-react";

const clients = [
  {
    id: "CLT001",
    name: "Aarav Technologies",
    initials: "AT",
    email: "contact@aaravtech.com",
    phone: "+91 98765 11111",
    assignedEmployee: "Priya Krishnan",
    services: 3,
    progress: 82,
    status: "Active",
    joined: "14 Aug 2026",
  },
  {
    id: "CLT002",
    name: "Green Leaf Foods",
    initials: "GL",
    email: "hello@greenleaffoods.com",
    phone: "+91 98765 22222",
    assignedEmployee: "Arun Kumar",
    services: 2,
    progress: 65,
    status: "Active",
    joined: "10 Aug 2026",
  },
  {
    id: "CLT003",
    name: "Sri Lakshmi Traders",
    initials: "SL",
    email: "srilakshmitraders@gmail.com",
    phone: "+91 98765 33333",
    assignedEmployee: "Meena Raj",
    services: 1,
    progress: 100,
    status: "Completed",
    joined: "02 Aug 2026",
  },
  {
    id: "CLT004",
    name: "Urban Nest Interiors",
    initials: "UN",
    email: "contact@urbannest.com",
    phone: "+91 98765 44444",
    assignedEmployee: "Rahul Sharma",
    services: 4,
    progress: 45,
    status: "Active",
    joined: "28 Jul 2026",
  },
  {
    id: "CLT005",
    name: "Bright Future Academy",
    initials: "BF",
    email: "admin@brightfuture.edu",
    phone: "+91 98765 55555",
    assignedEmployee: "Karthik Raj",
    services: 2,
    progress: 30,
    status: "Active",
    joined: "25 Jul 2026",
  },
  {
    id: "CLT006",
    name: "Maya Boutique",
    initials: "MB",
    email: "mayaboutique@gmail.com",
    phone: "+91 98765 66666",
    assignedEmployee: "Divya Srinivasan",
    services: 2,
    progress: 55,
    status: "New",
    joined: "22 Jul 2026",
  },
];

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        client.name.toLowerCase().includes(searchValue) ||
        client.email.toLowerCase().includes(searchValue) ||
        client.assignedEmployee.toLowerCase().includes(searchValue);

      const matchesStatus =
        status === "All" || client.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const activeClients = clients.filter(
    (client) => client.status === "Active"
  ).length;

  const newClients = clients.filter(
    (client) => client.status === "New"
  ).length;

  const completedClients = clients.filter(
    (client) => client.status === "Completed"
  ).length;

  return (
    <div className="space-y-7">

      {/* ========================================= */}
      {/* PAGE HEADER */}
      {/* ========================================= */}

      <section>
        <p className="text-sm font-medium text-[#c47a5a]">
          Admin Portal
        </p>

        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#173f35]">
          Clients
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#68736f]">
          Manage client accounts, assigned employees and service progress.
        </p>
      </section>


      {/* ========================================= */}
      {/* SUMMARY CARDS */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <SummaryCard
          icon={Users}
          label="Total Clients"
          value={clients.length}
        />

        <SummaryCard
          icon={CheckCircle2}
          label="Active Clients"
          value={activeClients}
        />

        <SummaryCard
          icon={UserPlus}
          label="New Clients"
          value={newClients}
        />

        <SummaryCard
          icon={Clock3}
          label="Completed"
          value={completedClients}
        />

      </section>


      {/* ========================================= */}
      {/* SEARCH + FILTER */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-4 shadow-sm sm:p-5">

        <div className="flex flex-col gap-3 md:flex-row">

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
            />

            <input
              type="text"
              placeholder="Search client, email or employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                h-12 w-full rounded-2xl
                border border-[#ddd8ce]
                bg-[#faf8f3]
                pl-11 pr-4
                text-sm text-[#26322f]
                outline-none
                transition
                placeholder:text-[#aaa59b]
                focus:border-[#173f35]
                focus:ring-2
                focus:ring-[#173f35]/10
              "
            />

          </div>


          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="
              h-12 rounded-2xl
              border border-[#ddd8ce]
              bg-[#faf8f3]
              px-4
              text-sm text-[#26322f]
              outline-none
              focus:border-[#173f35]
            "
          >
            <option value="All">All Clients</option>
            <option value="Active">Active</option>
            <option value="New">New</option>
            <option value="Completed">Completed</option>
          </select>

        </div>

      </section>


      {/* ========================================= */}
      {/* CLIENT LIST */}
      {/* ========================================= */}

      <section className="overflow-hidden rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

        {/* HEADER */}

        <div className="border-b border-[#eee9df] px-6 py-5">

          <h2 className="text-sm font-semibold text-[#173f35]">
            Client List
          </h2>

          <p className="mt-1 text-[11px] text-[#8a918d]">
            {filteredClients.length} clients found
          </p>

        </div>


        {/* DESKTOP TABLE */}

        <div className="hidden overflow-x-auto lg:block">

          <table className="w-full">

            <thead>

              <tr className="border-b border-[#eee9df] bg-[#faf8f3]">

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Client
                </th>

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Assigned Employee
                </th>

                <th className="px-6 py-4 text-center text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Services
                </th>

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Progress
                </th>

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Status
                </th>

                <th className="px-6 py-4" />

              </tr>

            </thead>


            <tbody className="divide-y divide-[#eee9df]">

              {filteredClients.map((client) => (

                <tr
                  key={client.id}
                  className="group transition hover:bg-[#faf8f3]"
                >

                  {/* CLIENT */}

                  <td className="px-6 py-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173f35] text-xs font-bold text-white">
                        {client.initials}
                      </div>

                      <div className="min-w-0">

                        <p className="text-sm font-semibold text-[#26322f]">
                          {client.name}
                        </p>

                        <p className="mt-1 text-[10px] text-[#8a918d]">
                          {client.email}
                        </p>

                      </div>

                    </div>

                  </td>


                  {/* EMPLOYEE */}

                  <td className="px-6 py-5">

                    <div className="flex items-center gap-2">

                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f3efe7] text-[#173f35]">
                        <UserRound size={14} />
                      </div>

                      <span className="text-xs font-medium text-[#26322f]">
                        {client.assignedEmployee}
                      </span>

                    </div>

                  </td>


                  {/* SERVICES */}

                  <td className="px-6 py-5 text-center">

                    <span className="text-sm font-semibold text-[#173f35]">
                      {client.services}
                    </span>

                  </td>


                  {/* PROGRESS */}

                  <td className="px-6 py-5">

                    <div className="w-32">

                      <div className="mb-1.5 flex justify-between">

                        <span className="text-[9px] text-[#8a918d]">
                          Overall
                        </span>

                        <span className="text-[9px] font-semibold text-[#173f35]">
                          {client.progress}%
                        </span>

                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-[#eee9df]">

                        <div
                          className="h-full rounded-full bg-[#173f35]"
                          style={{
                            width: `${client.progress}%`,
                          }}
                        />

                      </div>

                    </div>

                  </td>


                  {/* STATUS */}

                  <td className="px-6 py-5">

                    <span
                      className={`
                        inline-flex items-center gap-1.5
                        rounded-full px-2.5 py-1.5
                        text-[9px] font-semibold

                        ${
                          client.status === "Active"
                            ? "bg-[#e8f1eb] text-[#35634f]"
                            : client.status === "New"
                            ? "bg-[#f3efe7] text-[#8a6657]"
                            : "bg-[#e8f1eb] text-[#35634f]"
                        }
                      `}
                    >

                      <span className="h-1.5 w-1.5 rounded-full bg-current" />

                      {client.status}

                    </span>

                  </td>


                  {/* VIEW */}

                  <td className="px-6 py-5">

                    <Link
                      href={`/admin/clients/${client.id}`}
                      className="
                        flex h-9 w-9
                        items-center justify-center
                        rounded-xl
                        text-[#8a918d]
                        transition
                        hover:bg-[#f3efe7]
                        hover:text-[#173f35]
                      "
                    >
                      <ChevronRight size={18} />
                    </Link>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* ========================================= */}
        {/* MOBILE CLIENT CARDS */}
        {/* ========================================= */}

        <div className="divide-y divide-[#eee9df] lg:hidden">

          {filteredClients.map((client) => (

            <Link
              key={client.id}
              href={`/admin/clients/${client.id}`}
              className="block p-5 transition hover:bg-[#faf8f3]"
            >

              <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f35] text-xs font-bold text-white">
                  {client.initials}
                </div>

                <div className="min-w-0 flex-1">

                  <div className="flex items-start justify-between gap-3">

                    <div>

                      <p className="text-sm font-semibold text-[#26322f]">
                        {client.name}
                      </p>

                      <p className="mt-1 text-[10px] text-[#8a918d]">
                        {client.email}
                      </p>

                    </div>

                    <ChevronRight
                      size={18}
                      className="shrink-0 text-[#a09b91]"
                    />

                  </div>


                  <div className="mt-4">

                    <p className="text-[9px] text-[#a09b91]">
                      Assigned Employee
                    </p>

                    <p className="mt-1 text-xs font-medium text-[#173f35]">
                      {client.assignedEmployee}
                    </p>

                  </div>


                  <div className="mt-4 grid grid-cols-3 gap-3">

                    <div>
                      <p className="text-[9px] text-[#a09b91]">
                        Services
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#173f35]">
                        {client.services}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#a09b91]">
                        Progress
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#173f35]">
                        {client.progress}%
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#a09b91]">
                        Status
                      </p>

                      <p className="mt-1 text-xs font-semibold text-[#35634f]">
                        {client.status}
                      </p>
                    </div>

                  </div>


                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#eee9df]">

                    <div
                      className="h-full rounded-full bg-[#173f35]"
                      style={{
                        width: `${client.progress}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>


        {/* EMPTY */}

        {filteredClients.length === 0 && (

          <div className="px-6 py-16 text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#8a918d]">
              <UserRound size={22} />
            </div>

            <p className="mt-4 text-sm font-semibold text-[#173f35]">
              No clients found
            </p>

            <p className="mt-1 text-xs text-[#8a918d]">
              Try changing your search or filter.
            </p>

          </div>

        )}

      </section>


      {/* INFORMATION */}

      <div className="flex items-center gap-2 text-[11px] text-[#8a918d]">

        <BriefcaseBusiness size={14} />

        <span>
          Select a client to view their complete account and service details.
        </span>

      </div>

    </div>
  );
}


/* ========================================= */
/* SUMMARY CARD */
/* ========================================= */

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-5 shadow-sm">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#173f35]">
          <Icon size={20} />
        </div>

        <div>

          <p className="text-[10px] text-[#8a918d]">
            {label}
          </p>

          <p className="mt-1 text-2xl font-semibold text-[#173f35]">
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}