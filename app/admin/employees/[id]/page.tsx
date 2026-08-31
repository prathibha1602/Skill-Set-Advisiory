"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  Phone,
  UserRound,
  Users,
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

const assignedClients = [
  {
    name: "Aarav Technologies",
    service: "GST Registration",
    progress: 90,
    status: "In Progress",
  },
  {
    name: "Green Leaf Foods",
    service: "Income Tax Filing",
    progress: 65,
    status: "In Progress",
  },
  {
    name: "Sri Lakshmi Traders",
    service: "Business Registration",
    progress: 100,
    status: "Completed",
  },
  {
    name: "Urban Nest Interiors",
    service: "GST Return Filing",
    progress: 45,
    status: "In Progress",
  },
  {
    name: "Bright Future Academy",
    service: "Accounting Services",
    progress: 30,
    status: "In Progress",
  },
];

const recentRequests = [
  {
    client: "Aarav Technologies",
    request: "Upload GST registration certificate",
    time: "Today, 10:30 AM",
    status: "Pending",
  },
  {
    client: "Green Leaf Foods",
    request: "Income tax documents submitted",
    time: "Yesterday, 4:20 PM",
    status: "Review",
  },
  {
    client: "Urban Nest Interiors",
    request: "GST return filing request",
    time: "Yesterday, 11:15 AM",
    status: "New",
  },
];

const documents = [
  {
    name: "GST Certificate.pdf",
    client: "Aarav Technologies",
    date: "30 Aug 2026",
    status: "Submitted",
  },
  {
    name: "PAN Card.pdf",
    client: "Green Leaf Foods",
    date: "29 Aug 2026",
    status: "Submitted",
  },
  {
    name: "Bank Statement.pdf",
    client: "Urban Nest Interiors",
    date: "28 Aug 2026",
    status: "Review",
  },
];

export default function EmployeeDetailsPage() {
  const params = useParams();

  const employeeId = String(params.id);

  const employee =
    employees.find((item) => item.id === employeeId) || employees[0];

  return (
    <div className="space-y-7">

      {/* ========================================= */}
      {/* BACK */}
      {/* ========================================= */}

      <Link
        href="/admin/employees"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#68736f] transition hover:text-[#173f35]"
      >
        <ArrowLeft size={17} />
        Back to Employees
      </Link>


      {/* ========================================= */}
      {/* EMPLOYEE HEADER */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm sm:p-7">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#173f35] text-lg font-bold text-white">
              {employee.initials}
            </div>

            <div>

              <div className="flex flex-wrap items-center gap-2">

                <h1 className="text-2xl font-semibold tracking-tight text-[#173f35]">
                  {employee.name}
                </h1>

                <span
                  className={`
                    inline-flex items-center gap-1.5 rounded-full px-2.5 py-1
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

              <p className="mt-1 text-sm text-[#68736f]">
                {employee.role}
              </p>

              <p className="mt-1 text-[11px] text-[#a09b91]">
                Employee ID: {employee.id}
              </p>

            </div>

          </div>


          {/* CONTACT */}

          <div className="flex flex-col gap-2 sm:flex-row">

            <a
              href={`mailto:${employee.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ddd8ce] px-4 py-2.5 text-xs font-semibold text-[#173f35] transition hover:bg-[#f3efe7]"
            >
              <Mail size={15} />
              Email
            </a>

            <a
              href={`tel:${employee.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173f35] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#245246]"
            >
              <Phone size={15} />
              Call
            </a>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* SUMMARY */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <SummaryCard
          icon={Users}
          label="Assigned Clients"
          value={employee.clients}
        />

        <SummaryCard
          icon={BriefcaseBusiness}
          label="Active Services"
          value={employee.services}
        />

        <SummaryCard
          icon={CheckCircle2}
          label="Overall Progress"
          value={`${employee.progress}%`}
        />

        <SummaryCard
          icon={CalendarDays}
          label="Joined"
          value={employee.joined}
          small
        />

      </section>


      {/* ========================================= */}
      {/* EMPLOYEE INFORMATION + PROGRESS */}
      {/* ========================================= */}

      <section className="grid gap-6 xl:grid-cols-[1fr_1.5fr]">

        {/* INFORMATION */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm">

          <div className="mb-5">

            <h2 className="text-sm font-semibold text-[#173f35]">
              Employee Information
            </h2>

            <p className="mt-1 text-[11px] text-[#8a918d]">
              Basic employee account details
            </p>

          </div>


          <div className="space-y-4">

            <InfoRow
              icon={UserRound}
              label="Full Name"
              value={employee.name}
            />

            <InfoRow
              icon={BriefcaseBusiness}
              label="Role"
              value={employee.role}
            />

            <InfoRow
              icon={Mail}
              label="Email"
              value={employee.email}
            />

            <InfoRow
              icon={Phone}
              label="Phone"
              value={employee.phone}
            />

            <InfoRow
              icon={CalendarDays}
              label="Joined Date"
              value={employee.joined}
            />

          </div>

        </div>


        {/* OVERALL PROGRESS */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">

            <div>

              <h2 className="text-sm font-semibold text-[#173f35]">
                Employee Progress
              </h2>

              <p className="mt-1 text-[11px] text-[#8a918d]">
                Overall workload completion
              </p>

            </div>

            <span className="text-2xl font-semibold text-[#173f35]">
              {employee.progress}%
            </span>

          </div>


          <div className="h-3 overflow-hidden rounded-full bg-[#eee9df]">

            <div
              className="h-full rounded-full bg-[#173f35]"
              style={{
                width: `${employee.progress}%`,
              }}
            />

          </div>


          <div className="mt-7 grid grid-cols-3 gap-3">

            <ProgressStat
              label="Completed"
              value="18"
            />

            <ProgressStat
              label="In Progress"
              value="7"
            />

            <ProgressStat
              label="Pending"
              value="3"
            />

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* ASSIGNED CLIENTS */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

        <div className="border-b border-[#eee9df] px-6 py-5">

          <h2 className="text-sm font-semibold text-[#173f35]">
            Assigned Clients
          </h2>

          <p className="mt-1 text-[11px] text-[#8a918d]">
            Clients currently assigned to this employee
          </p>

        </div>


        <div className="divide-y divide-[#eee9df]">

          {assignedClients.map((client) => (

            <div
              key={client.name}
              className="p-5 transition hover:bg-[#faf8f3] sm:px-6"
            >

              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                    <UserRound size={18} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold text-[#26322f]">
                      {client.name}
                    </p>

                    <p className="mt-1 text-[10px] text-[#8a918d]">
                      {client.service}
                    </p>

                  </div>

                </div>


                <div className="w-full md:w-64">

                  <div className="mb-1.5 flex justify-between">

                    <span className="text-[9px] text-[#8a918d]">
                      Service Progress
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


                <span
                  className={`
                    self-start rounded-full px-2.5 py-1.5
                    text-[9px] font-semibold
                    ${
                      client.status === "Completed"
                        ? "bg-[#e8f1eb] text-[#35634f]"
                        : "bg-[#f3efe7] text-[#8a6657]"
                    }
                  `}
                >
                  {client.status}
                </span>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ========================================= */}
      {/* REQUESTS + DOCUMENTS */}
      {/* ========================================= */}

      <section className="grid gap-6 xl:grid-cols-2">

        {/* CLIENT REQUESTS */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

          <div className="border-b border-[#eee9df] px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                <Clock3 size={18} />
              </div>

              <div>

                <h2 className="text-sm font-semibold text-[#173f35]">
                  Recent Client Requests
                </h2>

                <p className="mt-1 text-[11px] text-[#8a918d]">
                  Latest requests assigned to this employee
                </p>

              </div>

            </div>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {recentRequests.map((request) => (

              <div
                key={request.client + request.request}
                className="p-5"
              >

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <p className="text-xs font-semibold text-[#26322f]">
                      {request.request}
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-[#173f35]">
                      {request.client}
                    </p>

                    <p className="mt-1 text-[9px] text-[#a09b91]">
                      {request.time}
                    </p>

                  </div>

                  <span className="rounded-full bg-[#f3efe7] px-2.5 py-1.5 text-[9px] font-semibold text-[#8a6657]">
                    {request.status}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* DOCUMENTS */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

          <div className="border-b border-[#eee9df] px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                <FileText size={18} />
              </div>

              <div>

                <h2 className="text-sm font-semibold text-[#173f35]">
                  Recent Documents
                </h2>

                <p className="mt-1 text-[11px] text-[#8a918d]">
                  Documents submitted by assigned clients
                </p>

              </div>

            </div>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {documents.map((document) => (

              <div
                key={document.name}
                className="flex items-center justify-between gap-3 p-5"
              >

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                    <FileText size={16} />
                  </div>

                  <div className="min-w-0">

                    <p className="truncate text-xs font-semibold text-[#26322f]">
                      {document.name}
                    </p>

                    <p className="mt-1 text-[9px] text-[#8a918d]">
                      {document.client} · {document.date}
                    </p>

                  </div>

                </div>


                <span className="shrink-0 rounded-full bg-[#e8f1eb] px-2.5 py-1.5 text-[9px] font-semibold text-[#35634f]">
                  {document.status}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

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
  small = false,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  small?: boolean;
}) {
  return (
    <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-5 shadow-sm">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#173f35]">
          <Icon size={20} />
        </div>

        <div className="min-w-0">

          <p className="text-[10px] text-[#8a918d]">
            {label}
          </p>

          <p
            className={`mt-1 font-semibold text-[#173f35] ${
              small ? "text-sm" : "text-2xl"
            }`}
          >
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}


/* ========================================= */
/* INFO ROW */
/* ========================================= */

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
        <Icon size={16} />
      </div>

      <div className="min-w-0">

        <p className="text-[9px] text-[#a09b91]">
          {label}
        </p>

        <p className="mt-0.5 truncate text-xs font-medium text-[#26322f]">
          {value}
        </p>

      </div>

    </div>
  );
}


/* ========================================= */
/* PROGRESS STAT */
/* ========================================= */

function ProgressStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-[#faf8f3] p-4 text-center">

      <p className="text-lg font-semibold text-[#173f35]">
        {value}
      </p>

      <p className="mt-1 text-[9px] text-[#8a918d]">
        {label}
      </p>

    </div>
  );
}