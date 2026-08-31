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
} from "lucide-react";

const clients = {
  CLT001: {
    name: "Aarav Technologies",
    initials: "AT",
    email: "contact@aaravtech.com",
    phone: "+91 98765 11111",
    assignedEmployee: "Priya Krishnan",
    status: "Active",
    joined: "14 Aug 2026",
    progress: 82,

    services: [
      {
        name: "GST Registration",
        progress: 100,
        status: "Completed",
        started: "15 Aug 2026",
      },
      {
        name: "Income Tax Filing",
        progress: 75,
        status: "In Progress",
        started: "18 Aug 2026",
      },
      {
        name: "Accounting & Bookkeeping",
        progress: 70,
        status: "In Progress",
        started: "20 Aug 2026",
      },
    ],

    documents: [
      {
        name: "PAN Card",
        status: "Submitted",
        date: "15 Aug 2026",
      },
      {
        name: "Aadhaar Card",
        status: "Submitted",
        date: "15 Aug 2026",
      },
      {
        name: "Bank Statement",
        status: "Under Review",
        date: "20 Aug 2026",
      },
      {
        name: "GST Certificate",
        status: "Approved",
        date: "22 Aug 2026",
      },
    ],

    appointments: [
      {
        date: "28 Aug 2026",
        time: "11:30 AM",
        type: "Tax Consultation",
        status: "Confirmed",
      },
      {
        date: "03 Sep 2026",
        time: "03:00 PM",
        type: "Accounting Review",
        status: "Pending",
      },
    ],
  },

  CLT002: {
    name: "Green Leaf Foods",
    initials: "GL",
    email: "hello@greenleaffoods.com",
    phone: "+91 98765 22222",
    assignedEmployee: "Arun Kumar",
    status: "Active",
    joined: "10 Aug 2026",
    progress: 65,

    services: [
      {
        name: "GST Registration",
        progress: 100,
        status: "Completed",
        started: "11 Aug 2026",
      },
      {
        name: "Income Tax Filing",
        progress: 65,
        status: "In Progress",
        started: "16 Aug 2026",
      },
    ],

    documents: [
      {
        name: "PAN Card",
        status: "Submitted",
        date: "11 Aug 2026",
      },
      {
        name: "Aadhaar Card",
        status: "Submitted",
        date: "11 Aug 2026",
      },
      {
        name: "Bank Statement",
        status: "Under Review",
        date: "17 Aug 2026",
      },
    ],

    appointments: [
      {
        date: "30 Aug 2026",
        time: "10:00 AM",
        type: "Tax Consultation",
        status: "Confirmed",
      },
    ],
  },
};

export default function ClientDetailsPage() {
  const params = useParams();

  const id = String(params.id);

  const client =
    clients[id as keyof typeof clients] ?? clients.CLT001;

  return (
    <div className="space-y-7">

      {/* ========================================= */}
      {/* BACK */}
      {/* ========================================= */}

      <Link
        href="/admin/clients"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#68736f] transition hover:text-[#173f35]"
      >
        <ArrowLeft size={17} />
        Back to Clients
      </Link>


      {/* ========================================= */}
      {/* CLIENT HEADER */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm sm:p-7">

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#173f35] text-lg font-bold text-white">
              {client.initials}
            </div>

            <div>

              <div className="flex flex-wrap items-center gap-3">

                <h1 className="text-2xl font-semibold tracking-tight text-[#173f35]">
                  {client.name}
                </h1>

                <span className="rounded-full bg-[#e8f1eb] px-3 py-1.5 text-[10px] font-semibold text-[#35634f]">
                  {client.status}
                </span>

              </div>

              <p className="mt-1 text-xs text-[#8a918d]">
                Client ID: {id}
              </p>

              <p className="mt-1 text-xs text-[#8a918d]">
                Client since {client.joined}
              </p>

            </div>

          </div>


          <div className="rounded-2xl bg-[#f3efe7] px-5 py-4">

            <p className="text-[10px] uppercase tracking-wider text-[#8a918d]">
              Overall Progress
            </p>

            <p className="mt-1 text-2xl font-semibold text-[#173f35]">
              {client.progress}%
            </p>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* CLIENT INFORMATION */}
      {/* ========================================= */}

      <section className="grid gap-5 lg:grid-cols-3">

        {/* CONTACT */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
              <UserRound size={18} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#173f35]">
                Client Information
              </h2>

              <p className="text-[10px] text-[#8a918d]">
                Contact details
              </p>
            </div>

          </div>


          <div className="mt-6 space-y-4">

            <InfoRow
              icon={Mail}
              label="Email"
              value={client.email}
            />

            <InfoRow
              icon={Phone}
              label="Phone"
              value={client.phone}
            />

          </div>

        </div>


        {/* EMPLOYEE */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
              <UserRound size={18} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#173f35]">
                Assigned Employee
              </h2>

              <p className="text-[10px] text-[#8a918d]">
                Responsible advisor
              </p>
            </div>

          </div>


          <div className="mt-6 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173f35] text-xs font-bold text-white">
              PK
            </div>

            <div>

              <p className="text-sm font-semibold text-[#26322f]">
                {client.assignedEmployee}
              </p>

              <p className="mt-1 text-[10px] text-[#8a918d]">
                Assigned advisor
              </p>

            </div>

          </div>

        </div>


        {/* PROGRESS */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
              <BriefcaseBusiness size={18} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#173f35]">
                Service Overview
              </h2>

              <p className="text-[10px] text-[#8a918d]">
                Current client progress
              </p>
            </div>

          </div>


          <div className="mt-6">

            <div className="flex items-center justify-between">

              <span className="text-xs text-[#68736f]">
                Overall progress
              </span>

              <span className="text-sm font-semibold text-[#173f35]">
                {client.progress}%
              </span>

            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eee9df]">

              <div
                className="h-full rounded-full bg-[#173f35]"
                style={{
                  width: `${client.progress}%`,
                }}
              />

            </div>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* SERVICES */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

        <div className="border-b border-[#eee9df] px-6 py-5">

          <h2 className="text-sm font-semibold text-[#173f35]">
            Client Services
          </h2>

          <p className="mt-1 text-[11px] text-[#8a918d]">
            Services currently assigned to this client
          </p>

        </div>


        <div className="divide-y divide-[#eee9df]">

          {client.services.map((service) => (

            <div
              key={service.name}
              className="p-6"
            >

              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>

                  <p className="text-sm font-semibold text-[#26322f]">
                    {service.name}
                  </p>

                  <p className="mt-1 text-[10px] text-[#8a918d]">
                    Started {service.started}
                  </p>

                </div>


                <span
                  className={`
                    w-fit rounded-full px-3 py-1.5
                    text-[10px] font-semibold

                    ${
                      service.status === "Completed"
                        ? "bg-[#e8f1eb] text-[#35634f]"
                        : "bg-[#f3efe7] text-[#8a6657]"
                    }
                  `}
                >
                  {service.status}
                </span>

              </div>


              <div className="mt-4">

                <div className="mb-2 flex justify-between">

                  <span className="text-[10px] text-[#8a918d]">
                    Progress
                  </span>

                  <span className="text-[10px] font-semibold text-[#173f35]">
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

            </div>

          ))}

        </div>

      </section>


      {/* ========================================= */}
      {/* DOCUMENTS + APPOINTMENTS */}
      {/* ========================================= */}

      <section className="grid gap-6 xl:grid-cols-2">


        {/* DOCUMENTS */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

          <div className="border-b border-[#eee9df] px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                <FileText size={18} />
              </div>

              <div>

                <h2 className="text-sm font-semibold text-[#173f35]">
                  Documents
                </h2>

                <p className="text-[10px] text-[#8a918d]">
                  Documents submitted by the client
                </p>

              </div>

            </div>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {client.documents.map((document) => (

              <div
                key={document.name}
                className="flex items-center justify-between gap-4 px-6 py-4"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                    <FileText size={16} />
                  </div>

                  <div>

                    <p className="text-xs font-semibold text-[#26322f]">
                      {document.name}
                    </p>

                    <p className="mt-1 text-[9px] text-[#8a918d]">
                      {document.date}
                    </p>

                  </div>

                </div>


                <span
                  className={`
                    rounded-full px-2.5 py-1.5
                    text-[9px] font-semibold

                    ${
                      document.status === "Approved"
                        ? "bg-[#e8f1eb] text-[#35634f]"
                        : document.status === "Submitted"
                        ? "bg-[#f3efe7] text-[#8a6657]"
                        : "bg-[#fff2df] text-[#a66a2c]"
                    }
                  `}
                >
                  {document.status}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* APPOINTMENTS */}

        <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

          <div className="border-b border-[#eee9df] px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                <CalendarDays size={18} />
              </div>

              <div>

                <h2 className="text-sm font-semibold text-[#173f35]">
                  Appointments
                </h2>

                <p className="text-[10px] text-[#8a918d]">
                  Client appointment requests and bookings
                </p>

              </div>

            </div>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {client.appointments.map((appointment, index) => (

              <div
                key={index}
                className="p-6"
              >

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <p className="text-sm font-semibold text-[#26322f]">
                      {appointment.type}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-[#8a918d]">

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={13} />
                        {appointment.date}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} />
                        {appointment.time}
                      </span>

                    </div>

                  </div>


                  <span
                    className={`
                      rounded-full px-2.5 py-1.5
                      text-[9px] font-semibold

                      ${
                        appointment.status === "Confirmed"
                          ? "bg-[#e8f1eb] text-[#35634f]"
                          : "bg-[#f3efe7] text-[#8a6657]"
                      }
                    `}
                  >
                    {appointment.status}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* ADMIN NOTE */}
      {/* ========================================= */}

      <div className="rounded-2xl border border-[#e3ded4] bg-[#f3efe7] px-5 py-4">

        <div className="flex items-start gap-3">

          <CheckCircle2
            size={17}
            className="mt-0.5 shrink-0 text-[#173f35]"
          />

          <div>

            <p className="text-xs font-semibold text-[#173f35]">
              Admin view
            </p>

            <p className="mt-1 text-[11px] leading-5 text-[#68736f]">
              This page is visible only to administrators. Client users
              cannot access this administrative information.
            </p>

          </div>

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
        <Icon size={15} />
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