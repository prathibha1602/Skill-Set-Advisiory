
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  FileText,
  Search,
  UserRound,
} from "lucide-react";

const requests = [
  {
    id: "REQ001",
    client: "Meena Raj",
    initials: "MR",
    service: "GST Registration",
    request: "New GST registration",
    description:
      "Client wants to register a new business for GST and has submitted the initial request.",
    date: "30 Aug 2026",
    time: "09:15 AM",
    priority: "High",
    status: "Pending",
  },
  {
    id: "REQ002",
    client: "Suresh Kumar",
    initials: "SK",
    service: "Income Tax Filing",
    request: "ITR filing assistance",
    description:
      "Client has requested assistance with filing the current financial year's income tax return.",
    date: "29 Aug 2026",
    time: "04:30 PM",
    priority: "Normal",
    status: "Pending",
  },
  {
    id: "REQ003",
    client: "Lakshmi Traders",
    initials: "LT",
    service: "Business Registration",
    request: "Business registration consultation",
    description:
      "Client needs guidance regarding the documents and process required for business registration.",
    date: "29 Aug 2026",
    time: "11:20 AM",
    priority: "Normal",
    status: "In Review",
  },
  {
    id: "REQ004",
    client: "Arun Kumar",
    initials: "AK",
    service: "GST Registration",
    request: "Additional document submission",
    description:
      "Client has submitted an additional document for the ongoing GST registration process.",
    date: "28 Aug 2026",
    time: "03:45 PM",
    priority: "Low",
    status: "In Review",
  },
  {
    id: "REQ005",
    client: "Priya Sharma",
    initials: "PS",
    service: "Income Tax Filing",
    request: "Income tax document clarification",
    description:
      "Client has requested clarification regarding a document required for the tax filing process.",
    date: "28 Aug 2026",
    time: "10:10 AM",
    priority: "High",
    status: "Pending",
  },
];

export default function ClientRequestsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.client.toLowerCase().includes(search.toLowerCase()) ||
      request.service.toLowerCase().includes(search.toLowerCase()) ||
      request.request.toLowerCase().includes(search.toLowerCase()) ||
      request.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || request.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
          Client Requests
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Review requests submitted by your clients and take the required
          action.
        </p>
      </section>


      {/* ========================================= */}
      {/* SUMMARY */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-3">

        {/* PENDING */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] p-5
            shadow-sm shadow-[#173f35]/5
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                flex h-11 w-11 items-center
                justify-center rounded-2xl
                bg-[#f8eee8] text-[#c47a5a]
              "
            >
              <Clock3 size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                03
              </p>

              <p className="text-xs text-[#8a918d]">
                Pending Requests
              </p>

            </div>

          </div>

        </div>


        {/* IN REVIEW */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] p-5
            shadow-sm shadow-[#173f35]/5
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
              <FileText size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                02
              </p>

              <p className="text-xs text-[#8a918d]">
                In Review
              </p>

            </div>

          </div>

        </div>


        {/* TOTAL */}

        <div
          className="
            rounded-3xl border border-[#e3ded4]
            bg-[#fffdf8] p-5
            shadow-sm shadow-[#173f35]/5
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
                05
              </p>

              <p className="text-xs text-[#8a918d]">
                Total Requests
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
            placeholder="Search requests, clients or services..."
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
          <option value="Pending">Pending</option>
          <option value="In Review">In Review</option>
        </select>

      </section>


      {/* ========================================= */}
      {/* REQUEST LIST */}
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
            lg:grid lg:grid-cols-[1.3fr_1.4fr_1fr_0.8fr_auto]
            lg:items-center lg:gap-4
          "
        >

          <span>Client</span>
          <span>Request</span>
          <span>Date</span>
          <span>Status</span>
          <span>Action</span>

        </div>


        {/* REQUESTS */}

        <div className="divide-y divide-[#eee9df]">

          {filteredRequests.length === 0 ? (

            <div className="px-6 py-14 text-center">

              <Search
                size={30}
                className="mx-auto text-[#a09b91]"
              />

              <p className="mt-3 text-sm font-semibold text-[#173f35]">
                No requests found
              </p>

              <p className="mt-1 text-xs text-[#8a918d]">
                Try changing your search or status filter.
              </p>

            </div>

          ) : (

            filteredRequests.map((request) => (

              <div
                key={request.id}
                className="
                  grid gap-4 px-6 py-5
                  transition hover:bg-[#fdfaf4]
                  lg:grid-cols-[1.3fr_1.4fr_1fr_0.8fr_auto]
                  lg:items-center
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
                    {request.initials}
                  </div>

                  <div className="min-w-0">

                    <p className="truncate text-sm font-semibold text-[#26322f]">
                      {request.client}
                    </p>

                    <p className="mt-0.5 text-[10px] text-[#8a918d]">
                      {request.id}
                    </p>

                  </div>

                </div>


                {/* REQUEST */}

                <div className="min-w-0">

                  <p className="truncate text-sm font-semibold text-[#26322f]">
                    {request.request}
                  </p>

                  <p className="mt-1 truncate text-xs text-[#8a918d]">
                    {request.service}
                  </p>

                  <p className="mt-1 line-clamp-1 text-[10px] text-[#a09b91]">
                    {request.description}
                  </p>

                </div>


                {/* DATE */}

                <div>

                  <p className="text-xs font-medium text-[#26322f]">
                    {request.date}
                  </p>

                  <p className="mt-1 text-[10px] text-[#8a918d]">
                    {request.time}
                  </p>

                </div>


                {/* STATUS */}

                <div className="flex items-center gap-2">

                  <span
                    className={`
                      inline-flex rounded-full
                      px-3 py-1.5
                      text-[10px] font-semibold
                      ${
                        request.status === "Pending"
                          ? "bg-[#f8eee8] text-[#a85f43]"
                          : "bg-[#f3efe7] text-[#68736f]"
                      }
                    `}
                  >
                    {request.status}
                  </span>

                </div>


                {/* ACTION */}

                <div>

                  <Link
                    href={`/employee/requests/${request.id}`}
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
                    View Request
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
