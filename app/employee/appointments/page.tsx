
"use client";

import { useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageSquare,
  Search,
  UserRound,
  X,
} from "lucide-react";

type Appointment = {
  id: number;
  client: string;
  initials: string;
  service: string;
  date: string;
  time: string;
  requestedOn: string;
  status: "Pending" | "Confirmed" | "Reschedule Requested" | "Completed";
  notes: string;
};

const initialAppointments: Appointment[] = [
  {
    id: 1,
    client: "Arun Kumar",
    initials: "AK",
    service: "GST Registration",
    date: "02 Sep 2026",
    time: "10:30 AM",
    requestedOn: "30 Aug 2026",
    status: "Pending",
    notes:
      "Client would like to discuss the documents required for GST registration.",
  },
  {
    id: 2,
    client: "Priya Sharma",
    initials: "PS",
    service: "Income Tax Filing",
    date: "03 Sep 2026",
    time: "02:00 PM",
    requestedOn: "29 Aug 2026",
    status: "Confirmed",
    notes:
      "Discussion regarding income tax filing and document verification.",
  },
  {
    id: 3,
    client: "Rahul Enterprises",
    initials: "RE",
    service: "Business Registration",
    date: "04 Sep 2026",
    time: "11:00 AM",
    requestedOn: "29 Aug 2026",
    status: "Reschedule Requested",
    notes:
      "Requested to discuss the business registration process and required documents.",
  },
  {
    id: 4,
    client: "Meena Raj",
    initials: "MR",
    service: "GST Registration",
    date: "28 Aug 2026",
    time: "04:00 PM",
    requestedOn: "26 Aug 2026",
    status: "Completed",
    notes:
      "Final discussion regarding GST registration completion.",
  },
];

export default function EmployeeAppointmentsPage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);

  const [showReschedule, setShowReschedule] = useState(false);

  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.client.toLowerCase().includes(search.toLowerCase()) ||
      appointment.service.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || appointment.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = (
    id: number,
    status: Appointment["status"]
  ) => {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status }
          : appointment
      )
    );

    setSelectedAppointment(null);
  };

  const suggestNewTime = () => {
    if (!selectedAppointment || !newDate || !newTime) {
      return;
    }

    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === selectedAppointment.id
          ? {
              ...appointment,
              date: newDate,
              time: newTime,
              status: "Reschedule Requested",
            }
          : appointment
      )
    );

    setShowReschedule(false);
    setSelectedAppointment(null);
    setNewDate("");
    setNewTime("");
  };

  const pendingCount = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const confirmedCount = appointments.filter(
    (appointment) => appointment.status === "Confirmed"
  ).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "Completed"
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
          Appointments
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Manage appointment requests from your clients and coordinate
          suitable meeting times.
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
                flex h-11 w-11 items-center justify-center
                rounded-2xl bg-[#f8eee8] text-[#c47a5a]
              "
            >
              <Clock3 size={21} />
            </div>

            <div>
              <p className="text-2xl font-semibold text-[#173f35]">
                {pendingCount}
              </p>

              <p className="text-xs text-[#8a918d]">
                Pending Requests
              </p>
            </div>

          </div>
        </div>


        {/* CONFIRMED */}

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
                flex h-11 w-11 items-center justify-center
                rounded-2xl bg-[#e8f1eb] text-[#35634f]
              "
            >
              <CheckCircle2 size={21} />
            </div>

            <div>
              <p className="text-2xl font-semibold text-[#173f35]">
                {confirmedCount}
              </p>

              <p className="text-xs text-[#8a918d]">
                Confirmed
              </p>
            </div>

          </div>
        </div>


        {/* COMPLETED */}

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
                flex h-11 w-11 items-center justify-center
                rounded-2xl bg-[#f3efe7] text-[#173f35]
              "
            >
              <CalendarDays size={21} />
            </div>

            <div>
              <p className="text-2xl font-semibold text-[#173f35]">
                {completedCount}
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
        "
      >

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
            placeholder="Search client or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full rounded-2xl
              border border-[#ddd8ce]
              bg-[#f8f5ef]
              py-3 pl-11 pr-4
              text-sm text-[#26322f]
              outline-none
              placeholder:text-[#a09b91]
              focus:border-[#173f35]
            "
          />

        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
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
          <option value="All">All Appointments</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Reschedule Requested">
            Reschedule Requested
          </option>
          <option value="Completed">Completed</option>
        </select>

      </section>


      {/* ========================================= */}
      {/* APPOINTMENT LIST */}
      {/* ========================================= */}

      <section
        className="
          overflow-hidden rounded-3xl
          border border-[#e3ded4]
          bg-[#fffdf8]
          shadow-sm shadow-[#173f35]/5
        "
      >

        <div
          className="
            hidden border-b border-[#eee9df]
            bg-[#f8f5ef]
            px-6 py-4
            text-[10px] font-bold uppercase
            tracking-[0.15em] text-[#a09b91]
            lg:grid
            lg:grid-cols-[1.3fr_1.3fr_1fr_0.9fr_auto]
            lg:items-center lg:gap-4
          "
        >
          <span>Client</span>
          <span>Service</span>
          <span>Date & Time</span>
          <span>Status</span>
          <span>Action</span>
        </div>


        <div className="divide-y divide-[#eee9df]">

          {filteredAppointments.length === 0 ? (

            <div className="px-6 py-14 text-center">

              <CalendarDays
                size={30}
                className="mx-auto text-[#a09b91]"
              />

              <p className="mt-3 text-sm font-semibold text-[#173f35]">
                No appointments found
              </p>

            </div>

          ) : (

            filteredAppointments.map((appointment) => (

              <div
                key={appointment.id}
                className="
                  grid gap-4 px-6 py-5
                  transition hover:bg-[#fdfaf4]
                  lg:grid-cols-[1.3fr_1.3fr_1fr_0.9fr_auto]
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
                    {appointment.initials}
                  </div>

                  <div>

                    <p className="text-sm font-semibold text-[#26322f]">
                      {appointment.client}
                    </p>

                    <p className="mt-1 text-[10px] text-[#8a918d]">
                      Requested {appointment.requestedOn}
                    </p>

                  </div>

                </div>


                {/* SERVICE */}

                <div>

                  <p className="text-sm font-medium text-[#26322f]">
                    {appointment.service}
                  </p>

                  <p className="mt-1 line-clamp-1 text-[10px] text-[#8a918d]">
                    {appointment.notes}
                  </p>

                </div>


                {/* DATE */}

                <div>

                  <p className="text-sm font-semibold text-[#26322f]">
                    {appointment.date}
                  </p>

                  <p className="mt-1 text-xs text-[#8a918d]">
                    {appointment.time}
                  </p>

                </div>


                {/* STATUS */}

                <div>

                  <span
                    className={`
                      inline-flex rounded-full
                      px-3 py-1.5
                      text-[10px] font-semibold
                      ${
                        appointment.status === "Pending"
                          ? "bg-[#f8eee8] text-[#a85f43]"
                          : appointment.status === "Confirmed"
                          ? "bg-[#e8f1eb] text-[#35634f]"
                          : appointment.status === "Completed"
                          ? "bg-[#f3efe7] text-[#68736f]"
                          : "bg-[#f4ece5] text-[#8b6650]"
                      }
                    `}
                  >
                    {appointment.status}
                  </span>

                </div>


                {/* ACTION */}

                <div>

                  <button
                    onClick={() =>
                      setSelectedAppointment(appointment)
                    }
                    className="
                      rounded-xl
                      bg-[#173f35]
                      px-4 py-2.5
                      text-xs font-semibold
                      text-white
                      transition
                      hover:bg-[#24584b]
                    "
                  >
                    Manage
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </section>


      {/* ========================================= */}
      {/* MANAGE APPOINTMENT MODAL */}
      {/* ========================================= */}

      {selectedAppointment && (

        <div
          className="
            fixed inset-0 z-[60]
            flex items-center justify-center
            bg-[#173f35]/30
            p-5 backdrop-blur-sm
          "
          onClick={() => setSelectedAppointment(null)}
        >

          <div
            className="
              w-full max-w-lg
              rounded-3xl
              border border-[#ddd8ce]
              bg-[#fffdf8]
              p-6
              shadow-2xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="flex items-start justify-between">

              <div>

                <p className="text-xs font-medium text-[#c47a5a]">
                  Appointment Request
                </p>

                <h2 className="mt-1 text-xl font-semibold text-[#173f35]">
                  {selectedAppointment.client}
                </h2>

              </div>

              <button
                onClick={() => setSelectedAppointment(null)}
                className="
                  rounded-xl p-2
                  text-[#68736f]
                  hover:bg-[#f3efe7]
                "
              >
                <X size={18} />
              </button>

            </div>


            {/* CLIENT INFO */}

            <div
              className="
                mt-5 rounded-2xl
                bg-[#f8f5ef] p-4
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-xl bg-[#173f35]
                    text-xs font-bold text-white
                  "
                >
                  {selectedAppointment.initials}
                </div>

                <div>

                  <p className="text-sm font-semibold text-[#26322f]">
                    {selectedAppointment.service}
                  </p>

                  <p className="mt-1 text-xs text-[#8a918d]">
                    {selectedAppointment.date} ·{" "}
                    {selectedAppointment.time}
                  </p>

                </div>

              </div>

              <div className="mt-4 flex gap-2">

                <MessageSquare
                  size={15}
                  className="mt-0.5 shrink-0 text-[#c47a5a]"
                />

                <p className="text-xs leading-5 text-[#68736f]">
                  {selectedAppointment.notes}
                </p>

              </div>

            </div>


            {/* ACTIONS */}

            {selectedAppointment.status === "Pending" && (

              <div className="mt-5 space-y-3">

                <button
                  onClick={() =>
                    updateStatus(
                      selectedAppointment.id,
                      "Confirmed"
                    )
                  }
                  className="
                    flex w-full items-center
                    justify-center gap-2
                    rounded-2xl
                    bg-[#173f35]
                    px-4 py-3.5
                    text-sm font-semibold
                    text-white
                    transition
                    hover:bg-[#24584b]
                  "
                >
                  <CheckCircle2 size={18} />
                  Accept Appointment
                </button>


                <button
                  onClick={() => setShowReschedule(true)}
                  className="
                    flex w-full items-center
                    justify-center gap-2
                    rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#fffdf8]
                    px-4 py-3.5
                    text-sm font-semibold
                    text-[#173f35]
                    transition
                    hover:bg-[#f3efe7]
                  "
                >
                  <CalendarDays size={18} />
                  Suggest Another Time
                </button>


                <button
                  onClick={() =>
                    updateStatus(
                      selectedAppointment.id,
                      "Reschedule Requested"
                    )
                  }
                  className="
                    flex w-full items-center
                    justify-center gap-2
                    rounded-2xl
                    px-4 py-3
                    text-xs font-medium
                    text-[#a85f43]
                    hover:bg-[#f8eee8]
                  "
                >
                  Reject / Ask Client to Reschedule
                </button>

              </div>

            )}


            {selectedAppointment.status === "Confirmed" && (

              <div
                className="
                  mt-5 rounded-2xl
                  bg-[#e8f1eb] p-4
                  text-center
                "
              >

                <CheckCircle2
                  size={24}
                  className="mx-auto text-[#35634f]"
                />

                <p className="mt-2 text-sm font-semibold text-[#35634f]">
                  Appointment Confirmed
                </p>

                <p className="mt-1 text-xs text-[#68736f]">
                  The client can see the confirmed appointment.
                </p>

              </div>

            )}

          </div>

        </div>

      )}


      {/* ========================================= */}
      {/* RESCHEDULE MODAL */}
      {/* ========================================= */}

      {showReschedule && selectedAppointment && (

        <div
          className="
            fixed inset-0 z-[70]
            flex items-center justify-center
            bg-[#173f35]/30
            p-5 backdrop-blur-sm
          "
          onClick={() => setShowReschedule(false)}
        >

          <div
            className="
              w-full max-w-md
              rounded-3xl
              border border-[#ddd8ce]
              bg-[#fffdf8]
              p-6 shadow-2xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-start justify-between">

              <div>

                <p className="text-xs font-medium text-[#c47a5a]">
                  Suggest New Time
                </p>

                <h2 className="mt-1 text-xl font-semibold text-[#173f35]">
                  {selectedAppointment.client}
                </h2>

              </div>

              <button
                onClick={() => setShowReschedule(false)}
                className="rounded-xl p-2 text-[#68736f] hover:bg-[#f3efe7]"
              >
                <X size={18} />
              </button>

            </div>


            <div className="mt-5 space-y-4">

              {/* DATE */}

              <div>

                <label className="mb-2 block text-xs font-semibold text-[#173f35]">
                  Suggested Date
                </label>

                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="
                    w-full rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#f8f5ef]
                    px-4 py-3
                    text-sm text-[#26322f]
                    outline-none
                    focus:border-[#173f35]
                  "
                />

              </div>


              {/* TIME */}

              <div>

                <label className="mb-2 block text-xs font-semibold text-[#173f35]">
                  Suggested Time
                </label>

                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="
                    w-full rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#f8f5ef]
                    px-4 py-3
                    text-sm text-[#26322f]
                    outline-none
                    focus:border-[#173f35]
                  "
                />

              </div>


              <button
                onClick={suggestNewTime}
                disabled={!newDate || !newTime}
                className="
                  flex w-full items-center
                  justify-center gap-2
                  rounded-2xl
                  bg-[#173f35]
                  px-4 py-3.5
                  text-sm font-semibold
                  text-white
                  transition
                  hover:bg-[#24584b]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                <CalendarDays size={18} />
                Send Suggested Time
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

