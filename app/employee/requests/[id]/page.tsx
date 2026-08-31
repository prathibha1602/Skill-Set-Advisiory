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

const requests = {
  REQ001: {
    id: "REQ001",
    client: "Arun Kumar",
    clientId: "CLT001",
    email: "arun.kumar@gmail.com",
    phone: "+91 98765 43210",
    service: "GST Registration",
    description:
      "Client has requested assistance with GST registration and related documentation.",
    submitted: "24 August 2026",
    status: "Pending",
    priority: "Normal",
    assignedTo: "Employee",
    documents: [
      {
        name: "PAN Card",
        status: "Submitted",
      },
      {
        name: "Aadhaar Card",
        status: "Submitted",
      },
      {
        name: "Business Address Proof",
        status: "Pending",
      },
    ],
    activity: [
      {
        title: "Request submitted by client",
        date: "24 August 2026",
      },
      {
        title: "Request assigned to employee",
        date: "25 August 2026",
      },
    ],
  },

  REQ002: {
    id: "REQ002",
    client: "Priya Sharma",
    clientId: "CLT002",
    email: "priya.sharma@gmail.com",
    phone: "+91 98765 12345",
    service: "Income Tax Filing",
    description:
      "Client has requested assistance with income tax filing.",
    submitted: "22 August 2026",
    status: "In Progress",
    priority: "High",
    assignedTo: "Employee",
    documents: [
      {
        name: "PAN Card",
        status: "Submitted",
      },
      {
        name: "Form 16",
        status: "Submitted",
      },
      {
        name: "Bank Statement",
        status: "Verified",
      },
    ],
    activity: [
      {
        title: "Request submitted by client",
        date: "22 August 2026",
      },
      {
        title: "Documents reviewed",
        date: "23 August 2026",
      },
      {
        title: "Request moved to In Progress",
        date: "24 August 2026",
      },
    ],
  },
};

export default function EmployeeRequestDetailsPage() {
  const params = useParams();

  const requestId = String(params.id).toUpperCase();

  const request =
    requests[requestId as keyof typeof requests];

  if (!request) {
    return (
      <div className="space-y-6">

        <Link
          href="/employee/requests"
          className="
            inline-flex items-center gap-2
            text-xs font-semibold
            text-[#68736f]
            hover:text-[#173f35]
          "
        >
          <ArrowLeft size={15} />
          Back to Requests
        </Link>

        <section className="
          rounded-3xl
          border border-[#e3ded4]
          bg-[#fffdf8]
          p-10 text-center
        ">
          <div className="
            mx-auto flex h-12 w-12
            items-center justify-center
            rounded-2xl bg-[#f3efe7]
            text-[#a09b91]
          ">
            <FileText size={22} />
          </div>

          <h1 className="
            mt-4 text-lg font-semibold
            text-[#173f35]
          ">
            Request Not Found
          </h1>

          <p className="
            mt-2 text-sm text-[#8a918d]
          ">
            The requested request could not be found.
          </p>
        </section>

      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* BACK */}

      <Link
        href="/employee/requests"
        className="
          inline-flex items-center gap-2
          text-xs font-semibold
          text-[#68736f]
          transition hover:text-[#173f35]
        "
      >
        <ArrowLeft size={15} />
        Back to Requests
      </Link>


      {/* HEADER */}

      <section className="
        rounded-3xl
        border border-[#e3ded4]
        bg-[#fffdf8]
        p-6 sm:p-8
      ">

        <div className="
          flex flex-col gap-6
          lg:flex-row lg:items-center
          lg:justify-between
        ">

          <div className="flex items-center gap-4">

            <div className="
              flex h-14 w-14 shrink-0
              items-center justify-center
              rounded-2xl
              bg-[#173f35]
              text-white
            ">
              <FileText size={23} />
            </div>

            <div>

              <div className="
                flex flex-wrap
                items-center gap-3
              ">

                <h1 className="
                  text-xl font-semibold
                  text-[#173f35]
                  sm:text-2xl
                ">
                  {request.service}
                </h1>

                <StatusBadge status={request.status} />

              </div>

              <p className="
                mt-1 text-xs
                text-[#8a918d]
              ">
                Request ID: {request.id}
              </p>

            </div>

          </div>


          <div className="
            flex items-center gap-2
            rounded-xl
            bg-[#f3efe7]
            px-4 py-3
          ">

            <Clock3
              size={15}
              className="text-[#c47a5a]"
            />

            <div>

              <p className="
                text-[10px]
                text-[#a09b91]
              ">
                Submitted
              </p>

              <p className="
                mt-0.5 text-xs
                font-semibold text-[#173f35]
              ">
                {request.submitted}
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* REQUEST SUMMARY */}

      <div className="
        grid gap-4
        sm:grid-cols-2
        lg:grid-cols-4
      ">

        <SummaryCard
          icon={<UserRound size={19} />}
          label="Client"
          value={request.client}
        />

        <SummaryCard
          icon={<BriefcaseBusiness size={19} />}
          label="Service"
          value={request.service}
        />

        <SummaryCard
          icon={<CalendarDays size={19} />}
          label="Submitted"
          value={request.submitted}
        />

        <SummaryCard
          icon={<Clock3 size={19} />}
          label="Priority"
          value={request.priority}
        />

      </div>


      {/* CLIENT INFORMATION */}

      <section className="
        rounded-3xl
        border border-[#e3ded4]
        bg-[#fffdf8]
      ">

        <div className="
          border-b border-[#eee9df]
          px-6 py-5 sm:px-8
        ">

          <h2 className="
            text-base font-semibold
            text-[#173f35]
          ">
            Client Information
          </h2>

        </div>


        <div className="
          grid gap-6
          p-6 sm:grid-cols-2
          sm:p-8
        ">

          <InfoItem
            icon={<UserRound size={16} />}
            label="Client"
            value={request.client}
          />

          <InfoItem
            icon={<Mail size={16} />}
            label="Email"
            value={request.email}
          />

          <InfoItem
            icon={<Phone size={16} />}
            label="Phone"
            value={request.phone}
          />

          <InfoItem
            icon={<UserRound size={16} />}
            label="Client ID"
            value={request.clientId}
          />

        </div>

      </section>


      {/* REQUEST DETAILS */}

      <section className="
        rounded-3xl
        border border-[#e3ded4]
        bg-[#fffdf8]
      ">

        <div className="
          border-b border-[#eee9df]
          px-6 py-5 sm:px-8
        ">

          <h2 className="
            text-base font-semibold
            text-[#173f35]
          ">
            Request Details
          </h2>

        </div>

        <div className="p-6 sm:p-8">

          <p className="
            text-sm leading-7
            text-[#68736f]
          ">
            {request.description}
          </p>

        </div>

      </section>


      {/* DOCUMENTS */}

      <section className="
        rounded-3xl
        border border-[#e3ded4]
        bg-[#fffdf8]
      ">

        <div className="
          border-b border-[#eee9df]
          px-6 py-5 sm:px-8
        ">

          <h2 className="
            text-base font-semibold
            text-[#173f35]
          ">
            Submitted Documents
          </h2>

          <p className="
            mt-1 text-xs
            text-[#8a918d]
          ">
            Documents related to this request.
          </p>

        </div>


        <div className="
          divide-y divide-[#eee9df]
        ">

          {request.documents.map((document) => (

            <div
              key={document.name}
              className="
                flex flex-col
                gap-3 p-5
                sm:flex-row
                sm:items-center
                sm:justify-between
                sm:px-8
              "
            >

              <div className="
                flex items-center gap-3
              ">

                <div className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-xl bg-[#f3efe7]
                  text-[#173f35]
                ">
                  <FileText size={16} />
                </div>

                <p className="
                  text-sm font-medium
                  text-[#26322f]
                ">
                  {document.name}
                </p>

              </div>


              <span
                className={`
                  w-fit rounded-full
                  px-3 py-1.5
                  text-[10px] font-semibold
                  ${
                    document.status === "Verified"
                      ? "bg-[#e8f1eb] text-[#35634f]"
                      : "bg-[#f3efe7] text-[#68736f]"
                  }
                `}
              >
                {document.status}
              </span>

            </div>

          ))}

        </div>

      </section>


      {/* ACTIVITY */}

      <section className="
        rounded-3xl
        border border-[#e3ded4]
        bg-[#fffdf8]
      ">

        <div className="
          border-b border-[#eee9df]
          px-6 py-5 sm:px-8
        ">

          <h2 className="
            text-base font-semibold
            text-[#173f35]
          ">
            Request Activity
          </h2>

        </div>


        <div className="p-6 sm:p-8">

          <div className="space-y-6">

            {request.activity.map(
              (item, index) => (

                <div
                  key={`${item.title}-${index}`}
                  className="flex gap-4"
                >

                  <div className="
                    flex h-9 w-9
                    shrink-0 items-center
                    justify-center
                    rounded-xl bg-[#f3efe7]
                    text-[#173f35]
                  ">
                    {index ===
                    request.activity.length - 1 ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Clock3 size={16} />
                    )}
                  </div>

                  <div>

                    <p className="
                      text-sm font-medium
                      text-[#26322f]
                    ">
                      {item.title}
                    </p>

                    <p className="
                      mt-1 text-[11px]
                      text-[#8a918d]
                    ">
                      {item.date}
                    </p>

                  </div>

                </div>

              )
            )}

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
    <div className="
      rounded-3xl
      border border-[#e3ded4]
      bg-[#fffdf8]
      p-5
    ">

      <div className="
        flex items-center gap-3
      ">

        <div className="
          flex h-10 w-10
          items-center justify-center
          rounded-xl bg-[#f3efe7]
          text-[#173f35]
        ">
          {icon}
        </div>

        <div className="min-w-0">

          <p className="
            text-[10px]
            text-[#a09b91]
          ">
            {label}
          </p>

          <p className="
            mt-1 truncate
            text-sm font-semibold
            text-[#173f35]
          ">
            {value}
          </p>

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
    <div className="
      flex items-start gap-3
    ">

      <div className="
        flex h-9 w-9
        shrink-0 items-center
        justify-center
        rounded-xl bg-[#f3efe7]
        text-[#173f35]
      ">
        {icon}
      </div>

      <div>

        <p className="
          text-[10px]
          font-semibold uppercase
          tracking-wider
          text-[#a09b91]
        ">
          {label}
        </p>

        <p className="
          mt-1 text-sm
          font-medium text-[#26322f]
        ">
          {value}
        </p>

      </div>

    </div>
  );
}


/* ========================================= */
/* STATUS BADGE */
/* ========================================= */

function StatusBadge({
  status,
}: {
  status: string;
}) {
  return (
    <span
      className={`
        rounded-full
        px-3 py-1.5
        text-[10px] font-bold
        ${
          status === "Completed"
            ? "bg-[#e8f1eb] text-[#35634f]"
            : status === "In Progress"
            ? "bg-[#f8eee8] text-[#a85f43]"
            : "bg-[#f3efe7] text-[#68736f]"
        }
      `}
    >
      {status}
    </span>
  );
}