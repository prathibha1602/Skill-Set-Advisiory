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
  UserX,
} from "lucide-react";

const employees = [
  {
    id: "EMP001",
    name: "Priya Krishnan",
    initials: "PK",
    role: "Senior Tax Consultant",
    email: "priya@skillsetadvisory.com",
    phone: "+91 98765 43210",
    clients: 8,
    services: 14,
    progress: 82,
    status: "Active",
    joined: "12 Jan 2025",
  },
  {
    id: "EMP002",
    name: "Arun Kumar",
    initials: "AK",
    role: "GST Consultant",
    email: "arun@skillsetadvisory.com",
    phone: "+91 98765 12345",
    clients: 6,
    services: 11,
    progress: 74,
    status: "Active",
    joined: "04 Mar 2025",
  },
  {
    id: "EMP003",
    name: "Meena Raj",
    initials: "MR",
    role: "Business Registration Consultant",
    email: "meena@skillsetadvisory.com",
    phone: "+91 99887 66554",
    clients: 5,
    services: 9,
    progress: 91,
    status: "Active",
    joined: "18 Feb 2025",
  },
  {
    id: "EMP004",
    name: "Rahul Sharma",
    initials: "RS",
    role: "Accounts Executive",
    email: "rahul@skillsetadvisory.com",
    phone: "+91 91234 56789",
    clients: 7,
    services: 12,
    progress: 67,
    status: "Active",
    joined: "22 Apr 2025",
  },
  {
    id: "EMP005",
    name: "Divya Srinivasan",
    initials: "DS",
    role: "Tax Consultant",
    email: "divya@skillsetadvisory.com",
    phone: "+91 90012 34567",
    clients: 4,
    services: 7,
    progress: 58,
    status: "On Leave",
    joined: "10 Jun 2025",
  },
  {
    id: "EMP006",
    name: "Karthik Raj",
    initials: "KR",
    role: "Compliance Executive",
    email: "karthik@skillsetadvisory.com",
    phone: "+91 93456 78901",
    clients: 5,
    services: 8,
    progress: 79,
    status: "Active",
    joined: "15 Jul 2025",
  },
];

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.role.toLowerCase().includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || employee.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const onLeaveEmployees = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  return (
    <div className="space-y-7">

      {/* ========================================= */}
      {/* PAGE HEADER */}
      {/* ========================================= */}

      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

        <div>
          <p className="text-sm font-medium text-[#c47a5a]">
            Admin Portal
          </p>

          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#173f35]">
            Employees
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#68736f]">
            Manage employees, assigned clients and service workload.
          </p>
        </div>

      </section>


      {/* ========================================= */}
      {/* SUMMARY CARDS */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-3">

        {/* TOTAL */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#173f35]">
              <Users size={21} />
            </div>

            <div>
              <p className="text-xs text-[#8a918d]">
                Total Employees
              </p>

              <p className="mt-1 text-2xl font-semibold text-[#173f35]">
                {employees.length}
              </p>
            </div>

          </div>

        </div>


        {/* ACTIVE */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8f1eb] text-[#35634f]">
              <CheckCircle2 size={21} />
            </div>

            <div>
              <p className="text-xs text-[#8a918d]">
                Active Employees
              </p>

              <p className="mt-1 text-2xl font-semibold text-[#173f35]">
                {activeEmployees}
              </p>
            </div>

          </div>

        </div>


        {/* ON LEAVE */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f8eee8] text-[#c47a5a]">
              <UserX size={21} />
            </div>

            <div>
              <p className="text-xs text-[#8a918d]">
                On Leave
              </p>

              <p className="mt-1 text-2xl font-semibold text-[#173f35]">
                {onLeaveEmployees}
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* SEARCH + FILTER */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-4 shadow-sm sm:p-5">

        <div className="flex flex-col gap-3 md:flex-row">

          {/* SEARCH */}

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
            />

            <input
              type="text"
              placeholder="Search employee, role or email..."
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


          {/* STATUS FILTER */}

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
            <option value="All">All Employees</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
          </select>

        </div>

      </section>


      {/* ========================================= */}
      {/* EMPLOYEE LIST */}
      {/* ========================================= */}

      <section className="overflow-hidden rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

        {/* HEADER */}

        <div className="border-b border-[#eee9df] px-6 py-5">

          <h2 className="text-sm font-semibold text-[#173f35]">
            Employee List
          </h2>

          <p className="mt-1 text-[11px] text-[#8a918d]">
            {filteredEmployees.length} employees found
          </p>

        </div>


        {/* DESKTOP TABLE */}

        <div className="hidden overflow-x-auto lg:block">

          <table className="w-full">

            <thead>

              <tr className="border-b border-[#eee9df] bg-[#faf8f3]">

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Employee
                </th>

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Role
                </th>

                <th className="px-6 py-4 text-center text-[10px] font-bold uppercase tracking-wider text-[#8a918d]">
                  Clients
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

              {filteredEmployees.map((employee) => (

                <tr
                  key={employee.id}
                  className="group transition hover:bg-[#faf8f3]"
                >

                  {/* EMPLOYEE */}

                  <td className="px-6 py-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173f35] text-xs font-bold text-white">
                        {employee.initials}
                      </div>

                      <div className="min-w-0">

                        <p className="text-sm font-semibold text-[#26322f]">
                          {employee.name}
                        </p>

                        <p className="mt-1 text-[10px] text-[#8a918d]">
                          {employee.email}
                        </p>

                      </div>

                    </div>

                  </td>


                  {/* ROLE */}

                  <td className="px-6 py-5">

                    <p className="text-xs font-medium text-[#26322f]">
                      {employee.role}
                    </p>

                  </td>


                  {/* CLIENTS */}

                  <td className="px-6 py-5 text-center">

                    <span className="text-sm font-semibold text-[#173f35]">
                      {employee.clients}
                    </span>

                  </td>


                  {/* SERVICES */}

                  <td className="px-6 py-5 text-center">

                    <span className="text-sm font-semibold text-[#173f35]">
                      {employee.services}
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
                          {employee.progress}%
                        </span>

                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-[#eee9df]">

                        <div
                          className="h-full rounded-full bg-[#173f35]"
                          style={{
                            width: `${employee.progress}%`,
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
                        rounded-full
                        px-2.5 py-1.5
                        text-[9px] font-semibold

                        ${
                          employee.status === "Active"
                            ? "bg-[#e8f1eb] text-[#35634f]"
                            : "bg-[#f8eee8] text-[#a85f43]"
                        }
                      `}
                    >

                      <span className="h-1.5 w-1.5 rounded-full bg-current" />

                      {employee.status}

                    </span>

                  </td>


                  {/* VIEW */}

                  <td className="px-6 py-5">

                    <Link
                      href={`/admin/employees/${employee.id}`}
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


        {/* MOBILE CARDS */}

        <div className="divide-y divide-[#eee9df] lg:hidden">

          {filteredEmployees.map((employee) => (

            <Link
              key={employee.id}
              href={`/admin/employees/${employee.id}`}
              className="block p-5 transition hover:bg-[#faf8f3]"
            >

              <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f35] text-xs font-bold text-white">
                  {employee.initials}
                </div>

                <div className="min-w-0 flex-1">

                  <div className="flex items-start justify-between gap-3">

                    <div>

                      <p className="text-sm font-semibold text-[#26322f]">
                        {employee.name}
                      </p>

                      <p className="mt-1 text-[10px] text-[#8a918d]">
                        {employee.role}
                      </p>

                    </div>

                    <ChevronRight
                      size={18}
                      className="shrink-0 text-[#a09b91]"
                    />

                  </div>


                  <div className="mt-4 grid grid-cols-3 gap-3">

                    <div>
                      <p className="text-[9px] text-[#a09b91]">
                        Clients
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#173f35]">
                        {employee.clients}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#a09b91]">
                        Services
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#173f35]">
                        {employee.services}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#a09b91]">
                        Progress
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#173f35]">
                        {employee.progress}%
                      </p>
                    </div>

                  </div>


                  <div className="mt-4">

                    <div className="h-1.5 overflow-hidden rounded-full bg-[#eee9df]">

                      <div
                        className="h-full rounded-full bg-[#173f35]"
                        style={{
                          width: `${employee.progress}%`,
                        }}
                      />

                    </div>

                  </div>


                  <div className="mt-3">

                    <span
                      className={`
                        inline-flex items-center gap-1.5
                        rounded-full
                        px-2.5 py-1.5
                        text-[9px] font-semibold

                        ${
                          employee.status === "Active"
                            ? "bg-[#e8f1eb] text-[#35634f]"
                            : "bg-[#f8eee8] text-[#a85f43]"
                        }
                      `}
                    >

                      <span className="h-1.5 w-1.5 rounded-full bg-current" />

                      {employee.status}

                    </span>

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>


        {/* EMPTY STATE */}

        {filteredEmployees.length === 0 && (

          <div className="px-6 py-16 text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#8a918d]">
              <UserRound size={22} />
            </div>

            <p className="mt-4 text-sm font-semibold text-[#173f35]">
              No employees found
            </p>

            <p className="mt-1 text-xs text-[#8a918d]">
              Try changing your search or filter.
            </p>

          </div>

        )}

      </section>


      {/* ========================================= */}
      {/* INFORMATION */}
      {/* ========================================= */}

      <div className="flex items-center gap-2 text-[11px] text-[#8a918d]">

        <BriefcaseBusiness size={14} />

        <span>
          Select an employee to view their assigned clients and detailed service progress.
        </span>

      </div>

    </div>
  );
}