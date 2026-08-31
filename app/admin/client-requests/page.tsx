"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpDown,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Eye,
  Filter,
  Search,
  UserRound,
  X,
  XCircle,
} from "lucide-react";

type RequestStatus = "Pending" | "In Progress" | "Completed" | "Rejected";
type Priority = "High" | "Medium" | "Low";

type ClientRequest = {
  id: string;
  client: string;
  initials: string;
  service: string;
  requestedDate: string;
  employee: string;
  priority: Priority;
  status: RequestStatus;
  description: string;
};

const initialRequests: ClientRequest[] = [
  {
    id: "REQ001",
    client: "Aarav Technologies",
    initials: "AT",
    service: "GST Registration",
    requestedDate: "28 Aug 2026",
    employee: "Priya Krishnan",
    priority: "High",
    status: "In Progress",
    description:
      "Client has requested assistance with GST registration and document submission.",
  },
  {
    id: "REQ002",
    client: "Green Leaf Foods",
    initials: "GL",
    service: "Income Tax Filing",
    requestedDate: "27 Aug 2026",
    employee: "Arun Kumar",
    priority: "Medium",
    status: "Pending",
    description:
      "Client submitted a request for income tax filing assistance.",
  },
  {
    id: "REQ003",
    client: "Bright Future Academy",
    initials: "BF",
    service: "Accounting & Bookkeeping",
    requestedDate: "26 Aug 2026",
    employee: "Meena Raj",
    priority: "Low",
    status: "In Progress",
    description:
      "Monthly accounting and bookkeeping service requested by the client.",
  },
  {
    id: "REQ004",
    client: "Nexora Solutions",
    initials: "NS",
    service: "Company Registration",
    requestedDate: "25 Aug 2026",
    employee: "Vikram Singh",
    priority: "High",
    status: "Pending",
    description:
      "Client wants to register a new private limited company.",
  },
  {
    id: "REQ005",
    client: "Urban Craft Studio",
    initials: "UC",
    service: "MSME Registration",
    requestedDate: "23 Aug 2026",
    employee: "Priya Krishnan",
    priority: "Low",
    status: "Completed",
    description:
      "MSME registration service has been successfully completed.",
  },
  {
    id: "REQ006",
    client: "Silverline Traders",
    initials: "ST",
    service: "GST Return Filing",
    requestedDate: "22 Aug 2026",
    employee: "Arun Kumar",
    priority: "Medium",
    status: "Rejected",
    description:
      "Request could not be processed because required documents were incomplete.",
  },
];

export default function ClientRequestsPage() {
  const [requests, setRequests] =
    useState<ClientRequest[]>(initialRequests);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] =
    useState<ClientRequest | null>(null);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        request.client.toLowerCase().includes(searchText) ||
        request.service.toLowerCase().includes(searchText) ||
        request.id.toLowerCase().includes(searchText) ||
        request.employee.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        request.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        request.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority
      );
    });
  }, [requests, search, statusFilter, priorityFilter]);

  const updateStatus = (
    id: string,
    status: RequestStatus
  ) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? { ...request, status }
          : request
      )
    );

    if (selectedRequest?.id === id) {
      setSelectedRequest({
        ...selectedRequest,
        status,
      });
    }
  };

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const inProgressCount = requests.filter(
    (request) => request.status === "In Progress"
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === "Completed"
  ).length;

  const highPriorityCount = requests.filter(
    (request) => request.priority === "High"
  ).length;

  return (
    <div className="space-y-7">

      {/* ========================================= */}
      {/* PAGE HEADER */}
      {/* ========================================= */}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

        <div>
          <p className="text-xs font-medium text-[#a09b91]">
            Admin Portal / Client Requests
          </p>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#173f35] sm:text-3xl">
            Client Requests
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
            Review incoming service requests, monitor their status,
            and manage the employees assigned to each client.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-[#e3ded4] bg-[#fffdf8] px-4 py-3">
          <BriefcaseBusiness
            size={17}
            className="text-[#173f35]"
          />

          <span className="text-xs font-medium text-[#68736f]">
            {requests.length} total requests
          </span>
        </div>

      </div>


      {/* ========================================= */}
      {/* SUMMARY CARDS */}
      {/* ========================================= */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <SummaryCard
          label="Pending Requests"
          value={pendingCount}
          icon={Clock3}
          description="Waiting for action"
        />

        <SummaryCard
          label="In Progress"
          value={inProgressCount}
          icon={AlertCircle}
          description="Currently being handled"
        />

        <SummaryCard
          label="Completed"
          value={completedCount}
          icon={CheckCircle2}
          description="Successfully completed"
        />

        <SummaryCard
          label="High Priority"
          value={highPriorityCount}
          icon={AlertCircle}
          description="Needs attention"
        />

      </div>


      {/* ========================================= */}
      {/* FILTER AREA */}
      {/* ========================================= */}

      <section className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-sm">

        <div className="flex flex-col gap-4 border-b border-[#eee9df] p-5 lg:flex-row lg:items-center lg:justify-between">

          {/* SEARCH */}

          <div className="relative w-full lg:max-w-md">

            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client, service, employee..."
              className="h-11 w-full rounded-xl border border-[#ddd8ce] bg-[#f8f5ef] pl-11 pr-4 text-sm text-[#26322f] outline-none transition placeholder:text-[#aaa59c] focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10"
            />

          </div>


          {/* FILTERS */}

          <div className="flex flex-wrap gap-2">

            <div className="relative">

              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a918d]"
              />

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="h-11 appearance-none rounded-xl border border-[#ddd8ce] bg-[#fffdf8] pl-9 pr-9 text-xs font-medium text-[#68736f] outline-none focus:border-[#173f35]"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">
                  In Progress
                </option>
                <option value="Completed">Completed</option>
                <option value="Rejected">Rejected</option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8a918d]"
              />

            </div>


            <div className="relative">

              <select
                value={priorityFilter}
                onChange={(e) =>
                  setPriorityFilter(e.target.value)
                }
                className="h-11 appearance-none rounded-xl border border-[#ddd8ce] bg-[#fffdf8] px-4 pr-9 text-xs font-medium text-[#68736f] outline-none focus:border-[#173f35]"
              >
                <option value="All">All Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8a918d]"
              />

            </div>

          </div>

        </div>


        {/* ========================================= */}
        {/* REQUEST TABLE */}
        {/* ========================================= */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px]">

            <thead>

              <tr className="border-b border-[#eee9df] bg-[#faf8f3]">

                <TableHeader>
                  Request
                </TableHeader>

                <TableHeader>
                  Client
                </TableHeader>

                <TableHeader>
                  Service
                </TableHeader>

                <TableHeader>
                  Employee
                </TableHeader>

                <TableHeader>
                  Priority
                </TableHeader>

                <TableHeader>
                  Status
                </TableHeader>

                <TableHeader>
                  Action
                </TableHeader>

              </tr>

            </thead>


            <tbody>

              {filteredRequests.map((request) => (

                <tr
                  key={request.id}
                  className="border-b border-[#eee9df] last:border-0 hover:bg-[#fcfaf6]"
                >

                  {/* REQUEST */}

                  <td className="px-5 py-5">

                    <div>

                      <p className="text-xs font-semibold text-[#173f35]">
                        {request.id}
                      </p>

                      <p className="mt-1 text-[10px] text-[#8a918d]">
                        {request.requestedDate}
                      </p>

                    </div>

                  </td>


                  {/* CLIENT */}

                  <td className="px-5 py-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#173f35] text-[10px] font-bold text-white">
                        {request.initials}
                      </div>

                      <div>

                        <p className="text-xs font-semibold text-[#26322f]">
                          {request.client}
                        </p>

                        <p className="mt-1 text-[10px] text-[#8a918d]">
                          Client
                        </p>

                      </div>

                    </div>

                  </td>


                  {/* SERVICE */}

                  <td className="px-5 py-5">

                    <p className="text-xs font-medium text-[#26322f]">
                      {request.service}
                    </p>

                  </td>


                  {/* EMPLOYEE */}

                  <td className="px-5 py-5">

                    <div className="flex items-center gap-2">

                      <UserRound
                        size={14}
                        className="text-[#8a918d]"
                      />

                      <span className="text-xs text-[#68736f]">
                        {request.employee}
                      </span>

                    </div>

                  </td>


                  {/* PRIORITY */}

                  <td className="px-5 py-5">

                    <PriorityBadge
                      priority={request.priority}
                    />

                  </td>


                  {/* STATUS */}

                  <td className="px-5 py-5">

                    <StatusBadge
                      status={request.status}
                    />

                  </td>


                  {/* ACTION */}

                  <td className="px-5 py-5">

                    <button
                      onClick={() =>
                        setSelectedRequest(request)
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-[#ddd8ce] bg-[#fffdf8] px-3 py-2 text-[11px] font-semibold text-[#173f35] transition hover:border-[#173f35] hover:bg-[#f3efe7]"
                    >
                      <Eye size={14} />
                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>


          {/* EMPTY */}

          {filteredRequests.length === 0 && (

            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#8a918d]">
                <Search size={20} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#173f35]">
                No requests found
              </h3>

              <p className="mt-1 text-xs text-[#8a918d]">
                Try changing your search or filters.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* ========================================= */}
      {/* REQUEST DETAILS MODAL */}
      {/* ========================================= */}

      {selectedRequest && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#173f35]/30 p-4 backdrop-blur-sm">

          <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e3ded4] bg-[#fffdf8] shadow-2xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-[#eee9df] px-6 py-5">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a09b91]">
                  Client Request
                </p>

                <h2 className="mt-1 text-lg font-semibold text-[#173f35]">
                  {selectedRequest.id}
                </h2>

              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="rounded-xl p-2 text-[#68736f] transition hover:bg-[#f3efe7]"
              >
                <X size={19} />
              </button>

            </div>


            {/* MODAL CONTENT */}

            <div className="space-y-6 p-6">

              {/* CLIENT */}

              <div className="flex items-center gap-4 rounded-2xl bg-[#f3efe7] p-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173f35] text-sm font-bold text-white">
                  {selectedRequest.initials}
                </div>

                <div>

                  <p className="text-sm font-semibold text-[#173f35]">
                    {selectedRequest.client}
                  </p>

                  <p className="mt-1 text-xs text-[#8a918d]">
                    Requested on {selectedRequest.requestedDate}
                  </p>

                </div>

              </div>


              {/* DETAILS */}

              <div className="grid gap-5 sm:grid-cols-2">

                <DetailItem
                  label="Service"
                  value={selectedRequest.service}
                />

                <DetailItem
                  label="Assigned Employee"
                  value={selectedRequest.employee}
                />

                <DetailItem
                  label="Priority"
                  value={selectedRequest.priority}
                />

                <DetailItem
                  label="Current Status"
                  value={selectedRequest.status}
                />

              </div>


              {/* DESCRIPTION */}

              <div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Request Description
                </p>

                <div className="mt-2 rounded-2xl border border-[#eee9df] bg-[#faf8f3] p-4">

                  <p className="text-sm leading-6 text-[#68736f]">
                    {selectedRequest.description}
                  </p>

                </div>

              </div>


              {/* STATUS ACTIONS */}

              <div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Update Request
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">

                  <button
                    onClick={() =>
                      updateStatus(
                        selectedRequest.id,
                        "In Progress"
                      )
                    }
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#173f35] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#245247]"
                  >
                    <Clock3 size={15} />
                    In Progress
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(
                        selectedRequest.id,
                        "Completed"
                      )
                    }
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#d8e5dc] bg-[#e8f1eb] px-4 py-3 text-xs font-semibold text-[#35634f] transition hover:bg-[#dceade]"
                  >
                    <Check size={15} />
                    Complete
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(
                        selectedRequest.id,
                        "Rejected"
                      )
                    }
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#ead8d0] bg-[#f8eee9] px-4 py-3 text-xs font-semibold text-[#a35f49] transition hover:bg-[#f4e5de]"
                  >
                    <XCircle size={15} />
                    Reject
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}


/* ========================================= */
/* SUMMARY CARD */
/* ========================================= */

function SummaryCard({
  label,
  value,
  icon: Icon,
  description,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-[#e3ded4] bg-[#fffdf8] p-5 shadow-sm">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
            {label}
          </p>

          <p className="mt-2 text-2xl font-semibold text-[#173f35]">
            {value}
          </p>

          <p className="mt-1 text-[10px] text-[#8a918d]">
            {description}
          </p>

        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
          <Icon size={18} />
        </div>

      </div>

    </div>
  );
}


/* ========================================= */
/* TABLE HEADER */
/* ========================================= */

function TableHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
      {children}
    </th>
  );
}


/* ========================================= */
/* STATUS BADGE */
/* ========================================= */

function StatusBadge({
  status,
}: {
  status: RequestStatus;
}) {
  const styles = {
    Pending: "bg-[#fff2df] text-[#a66a2c]",
    "In Progress": "bg-[#edf0f5] text-[#52627a]",
    Completed: "bg-[#e8f1eb] text-[#35634f]",
    Rejected: "bg-[#f8eee9] text-[#a35f49]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1.5 text-[9px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}


/* ========================================= */
/* PRIORITY BADGE */
/* ========================================= */

function PriorityBadge({
  priority,
}: {
  priority: Priority;
}) {
  const styles = {
    High: "bg-[#f8eee9] text-[#a35f49]",
    Medium: "bg-[#fff2df] text-[#a66a2c]",
    Low: "bg-[#e8f1eb] text-[#35634f]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1.5 text-[9px] font-semibold ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}


/* ========================================= */
/* DETAIL ITEM */
/* ========================================= */

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-[#26322f]">
        {value}
      </p>

    </div>
  );
}