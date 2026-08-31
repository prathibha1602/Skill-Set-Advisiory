"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { useParams } from "next/navigation";

const clients = {
  CLT001: {
    id: "CLT001",
    name: "Arun Kumar",
    company: "Arun Kumar Enterprises",
    email: "arun@example.com",
    phone: "+91 98765 43210",
    joined: "12 January 2026",
    status: "Active",

    services: [
      {
        name: "Business Registration",
        status: "In Progress",
        progress: 75,
        started: "15 January 2026",
      },
      {
        name: "GST Registration",
        status: "Completed",
        progress: 100,
        started: "18 January 2026",
      },
      {
        name: "Tax Consultation",
        status: "Pending",
        progress: 25,
        started: "10 February 2026",
      },
    ],

    documents: [
      {
        name: "PAN Card",
        type: "Identity Document",
        submitted: "15 January 2026",
        status: "Verified",
      },
      {
        name: "Aadhaar Card",
        type: "Identity Document",
        submitted: "15 January 2026",
        status: "Verified",
      },
      {
        name: "Business Registration Certificate",
        type: "Business Document",
        submitted: "17 January 2026",
        status: "Verified",
      },
      {
        name: "Bank Statement",
        type: "Financial Document",
        submitted: "20 January 2026",
        status: "Pending Review",
      },
    ],

    activities: [
      {
        title: "Bank Statement submitted",
        date: "20 February 2026",
        type: "document",
      },
      {
        title: "GST Registration completed",
        date: "18 February 2026",
        type: "service",
      },
      {
        title: "Business Registration updated",
        date: "15 February 2026",
        type: "service",
      },
    ],
  },

  CLT002: {
    id: "CLT002",
    name: "Meena Sharma",
    company: "Meena Enterprises",
    email: "meena@example.com",
    phone: "+91 98765 12345",
    joined: "18 January 2026",
    status: "Active",

    services: [
      {
        name: "Business Registration",
        status: "Completed",
        progress: 100,
        started: "20 January 2026",
      },
      {
        name: "Tax Consultation",
        status: "In Progress",
        progress: 60,
        started: "02 February 2026",
      },
    ],

    documents: [
      {
        name: "PAN Card",
        type: "Identity Document",
        submitted: "20 January 2026",
        status: "Verified",
      },
      {
        name: "Aadhaar Card",
        type: "Identity Document",
        submitted: "20 January 2026",
        status: "Verified",
      },
      {
        name: "Bank Statement",
        type: "Financial Document",
        submitted: "04 February 2026",
        status: "Verified",
      },
    ],

    activities: [
      {
        title: "Tax Consultation updated",
        date: "22 February 2026",
        type: "service",
      },
      {
        title: "Bank Statement verified",
        date: "08 February 2026",
        type: "document",
      },
    ],
  },
};

export default function EmployeeClientDetailsPage() {
  const params = useParams();

  const clientId = String(params.id).toUpperCase();

  const client =
    clients[clientId as keyof typeof clients] ?? clients.CLT001;

  return (
    <div className="space-y-8">

      {/* ========================================= */}
      {/* BACK */}
      {/* ========================================= */}

      <Link
        href="/employee/clients"
        className="
          inline-flex items-center gap-2
          text-xs font-semibold
          text-[#68736f]
          transition
          hover:text-[#173f35]
        "
      >
        <ArrowLeft size={15} />
        Back to Clients
      </Link>


      {/* ========================================= */}
      {/* CLIENT HEADER */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="p-6 sm:p-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              {/* AVATAR */}

              <div className="
                flex h-16 w-16 shrink-0
                items-center justify-center
                rounded-2xl
                bg-[#173f35]
                text-lg font-bold
                text-white
              ">
                {client.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>


              <div>

                <div className="flex flex-wrap items-center gap-3">

                  <h1 className="text-xl font-semibold text-[#173f35] sm:text-2xl">
                    {client.name}
                  </h1>

                  <span className="
                    inline-flex items-center gap-1.5
                    rounded-full
                    bg-[#173f35]/10
                    px-3 py-1.5
                    text-[10px] font-bold
                    text-[#173f35]
                  ">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#173f35]" />
                    {client.status}
                  </span>

                </div>

                <p className="mt-1 text-sm text-[#68736f]">
                  {client.company}
                </p>

                <p className="mt-1 text-[11px] text-[#a09b91]">
                  Client ID: {client.id}
                </p>

              </div>

            </div>


            {/* CONTACT */}

            <div className="space-y-2">

              <div className="flex items-center gap-2 text-xs text-[#68736f]">
                <Mail size={14} />
                {client.email}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#68736f]">
                <Phone size={14} />
                {client.phone}
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* SUMMARY */}
      {/* ========================================= */}

      <div className="grid gap-4 sm:grid-cols-3">

        <SummaryCard
          icon={<BriefcaseBusiness size={19} />}
          label="Services"
          value={String(client.services.length)}
        />

        <SummaryCard
          icon={<CheckCircle2 size={19} />}
          label="Completed"
          value={String(
            client.services.filter(
              (service) => service.status === "Completed"
            ).length
          )}
        />

        <SummaryCard
          icon={<FileText size={19} />}
          label="Documents"
          value={String(client.documents.length)}
        />

      </div>


      {/* ========================================= */}
      {/* CLIENT INFORMATION */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] px-6 py-5 sm:px-8">

          <h2 className="text-base font-semibold text-[#173f35]">
            Client Information
          </h2>

        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">

          <InfoItem
            icon={<UserRound size={16} />}
            label="Full Name"
            value={client.name}
          />

          <InfoItem
            icon={<BriefcaseBusiness size={16} />}
            label="Company"
            value={client.company}
          />

          <InfoItem
            icon={<Mail size={16} />}
            label="Email"
            value={client.email}
          />

          <InfoItem
            icon={<Phone size={16} />}
            label="Phone"
            value={client.phone}
          />

          <InfoItem
            icon={<Clock3 size={16} />}
            label="Client Since"
            value={client.joined}
          />

          <InfoItem
            icon={<UserRound size={16} />}
            label="Client ID"
            value={client.id}
          />

        </div>

      </section>


      {/* ========================================= */}
      {/* SERVICES */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] px-6 py-5 sm:px-8">

          <h2 className="text-base font-semibold text-[#173f35]">
            Services
          </h2>

          <p className="mt-1 text-xs text-[#8a918d]">
            Services currently assigned to this client.
          </p>

        </div>


        <div className="divide-y divide-[#eee9df]">

          {client.services.map((service) => (

            <div
              key={service.name}
              className="p-6 sm:px-8"
            >

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <h3 className="text-sm font-semibold text-[#173f35]">
                    {service.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#8a918d]">
                    Started {service.started}
                  </p>

                </div>


                <span
                  className={`
                    w-fit rounded-full
                    px-3 py-1.5
                    text-[10px] font-bold
                    ${
                      service.status === "Completed"
                        ? "bg-[#173f35]/10 text-[#173f35]"
                        : service.status === "In Progress"
                        ? "bg-[#c47a5a]/10 text-[#a85f43]"
                        : "bg-[#eee9df] text-[#68736f]"
                    }
                  `}
                >
                  {service.status}
                </span>

              </div>


              {/* PROGRESS */}

              <div className="mt-4">

                <div className="mb-2 flex items-center justify-between">

                  <span className="text-[10px] text-[#8a918d]">
                    Progress
                  </span>

                  <span className="text-[10px] font-semibold text-[#173f35]">
                    {service.progress}%
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">

                  <div
                    className="h-full rounded-full bg-[#173f35] transition-all"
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
      {/* DOCUMENTS */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] px-6 py-5 sm:px-8">

          <h2 className="text-base font-semibold text-[#173f35]">
            Documents Submitted
          </h2>

          <p className="mt-1 text-xs text-[#8a918d]">
            Documents submitted by the client for their services.
          </p>

        </div>


        {/* DESKTOP */}

        <div className="hidden overflow-x-auto md:block">

          <table className="w-full">

            <thead>

              <tr className="border-b border-[#eee9df] bg-[#faf7f1]">

                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Document
                </th>

                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Type
                </th>

                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Submitted
                </th>

                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Status
                </th>

                <th className="px-8 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  File
                </th>

              </tr>

            </thead>


            <tbody className="divide-y divide-[#eee9df]">

              {client.documents.map((document) => (

                <tr
                  key={document.name}
                  className="transition hover:bg-[#faf7f1]"
                >

                  <td className="px-8 py-5">

                    <div className="flex items-center gap-3">

                      <div className="
                        flex h-9 w-9
                        items-center justify-center
                        rounded-xl
                        bg-[#f3efe7]
                        text-[#173f35]
                      ">
                        <FileText size={16} />
                      </div>

                      <p className="text-sm font-semibold text-[#173f35]">
                        {document.name}
                      </p>

                    </div>

                  </td>


                  <td className="px-8 py-5 text-xs text-[#68736f]">
                    {document.type}
                  </td>


                  <td className="px-8 py-5 text-xs text-[#68736f]">
                    {document.submitted}
                  </td>


                  <td className="px-8 py-5">

                    <span
                      className={`
                        rounded-full
                        px-3 py-1.5
                        text-[10px] font-bold
                        ${
                          document.status === "Verified"
                            ? "bg-[#173f35]/10 text-[#173f35]"
                            : "bg-[#c47a5a]/10 text-[#a85f43]"
                        }
                      `}
                    >
                      {document.status}
                    </span>

                  </td>


                  <td className="px-8 py-5 text-right">

                    <button
                      type="button"
                      className="
                        inline-flex items-center gap-2
                        rounded-xl
                        bg-[#f3efe7]
                        px-3 py-2
                        text-[10px] font-semibold
                        text-[#173f35]
                        transition
                        hover:bg-[#173f35]
                        hover:text-white
                      "
                    >
                      <Download size={13} />
                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* MOBILE */}

        <div className="divide-y divide-[#eee9df] md:hidden">

          {client.documents.map((document) => (

            <div
              key={document.name}
              className="p-5"
            >

              <div className="flex items-start justify-between gap-3">

                <div className="flex items-start gap-3">

                  <div className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-[#f3efe7]
                    text-[#173f35]
                  ">
                    <FileText size={16} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold text-[#173f35]">
                      {document.name}
                    </p>

                    <p className="mt-1 text-[11px] text-[#8a918d]">
                      {document.type}
                    </p>

                  </div>

                </div>

                <span
                  className={`
                    whitespace-nowrap
                    rounded-full
                    px-2.5 py-1
                    text-[9px] font-bold
                    ${
                      document.status === "Verified"
                        ? "bg-[#173f35]/10 text-[#173f35]"
                        : "bg-[#c47a5a]/10 text-[#a85f43]"
                    }
                  `}
                >
                  {document.status}
                </span>

              </div>


              <div className="mt-4 flex items-center justify-between">

                <p className="text-[11px] text-[#8a918d]">
                  Submitted {document.submitted}
                </p>

                <button
                  type="button"
                  className="
                    inline-flex items-center gap-1.5
                    rounded-xl
                    bg-[#f3efe7]
                    px-3 py-2
                    text-[10px] font-semibold
                    text-[#173f35]
                  "
                >
                  <Download size={12} />
                  View
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ========================================= */}
      {/* RECENT ACTIVITY */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] px-6 py-5 sm:px-8">

          <h2 className="text-base font-semibold text-[#173f35]">
            Recent Activity
          </h2>

        </div>


        <div className="p-6 sm:p-8">

          <div className="space-y-6">

            {client.activities.map((activity, index) => (

              <div
                key={`${activity.title}-${index}`}
                className="flex gap-4"
              >

                <div className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-[#f3efe7]
                  text-[#173f35]
                ">
                  {activity.type === "document" ? (
                    <FileText size={15} />
                  ) : (
                    <BriefcaseBusiness size={15} />
                  )}
                </div>

                <div>

                  <p className="text-sm font-medium text-[#26322f]">
                    {activity.title}
                  </p>

                  <p className="mt-1 text-[11px] text-[#8a918d]">
                    {activity.date}
                  </p>

                </div>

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
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-xs text-[#8a918d]">
            {label}
          </p>

          <p className="mt-2 text-2xl font-semibold text-[#173f35]">
            {value}
          </p>

        </div>

        <div className="
          flex h-11 w-11
          items-center justify-center
          rounded-2xl
          bg-[#f3efe7]
          text-[#173f35]
        ">
          {icon}
        </div>

      </div>

    </div>
  );
}


/* ========================================= */
/* INFO ITEM */
/* ========================================= */

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">

      <div className="
        flex h-9 w-9 shrink-0
        items-center justify-center
        rounded-xl
        bg-[#f3efe7]
        text-[#173f35]
      ">
        {icon}
      </div>

      <div>

        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#a09b91]">
          {label}
        </p>

        <p className="mt-1 text-sm font-medium text-[#26322f]">
          {value}
        </p>

      </div>

    </div>
  );
}