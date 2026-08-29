"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageSquareText,
  XCircle,
} from "lucide-react";
import { useState } from "react";

const services = [
  "GST Registration",
  "Income Tax Filing",
  "Accounting & Bookkeeping",
  "Business Consultation",
];

const appointmentRequests = [
  {
    service: "GST Registration",
    date: "05 Sep 2026",
    time: "10:30 AM",
    status: "Pending",
    message: "I would like to discuss the GST registration process.",
  },
  {
    service: "Income Tax Filing",
    date: "12 Sep 2026",
    time: "11:00 AM",
    status: "Confirmed",
    message: "Need to discuss my income tax filing.",
  },
];

export default function AppointmentsPage() {
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const [requests, setRequests] = useState(appointmentRequests);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time) {
      alert("Please select a date and time.");
      return;
    }

    const selectedDate = new Date(date);

    const formattedDate = selectedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newRequest = {
      service,
      date: formattedDate,
      time,
      status: "Pending",
      message:
        message || "Appointment requested by the client.",
    };

    setRequests((previous) => [newRequest, ...previous]);

    setDate("");
    setTime("");
    setMessage("");

    alert(
      "Appointment request submitted successfully. Skillset Advisory will confirm the appointment."
    );
  };

  return (
    <div className="mx-auto max-w-6xl">

      {/* HEADER */}

      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c47a5a]">
          Appointments
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#173f35] sm:text-4xl">
          Schedule an Appointment
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Request a convenient date and time to speak with the Skillset
          Advisory team.
        </p>
      </div>


      {/* MAIN GRID */}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.15fr]">


        {/* BOOKING FORM */}

        <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-6 sm:p-8">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173f35]/10 text-[#173f35]">
              <CalendarDays size={22} />
            </div>

            <div>

              <h2 className="font-semibold text-[#173f35]">
                Request an Appointment
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Select your preferred schedule.
              </p>

            </div>

          </div>


          <form
            onSubmit={handleSubmit}
            className="mt-7 space-y-5"
          >

            {/* SERVICE */}

            <div>

              <label className="text-xs font-semibold text-[#173f35]">
                Service
              </label>

              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] px-4 py-3 text-sm text-[#173f35] outline-none focus:border-[#173f35]"
              >
                {services.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

            </div>


            {/* DATE */}

            <div>

              <label className="text-xs font-semibold text-[#173f35]">
                Preferred Date
              </label>

              <input
                type="date"
                value={date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] px-4 py-3 text-sm text-[#173f35] outline-none focus:border-[#173f35]"
              />

            </div>


            {/* TIME */}

            <div>

              <label className="text-xs font-semibold text-[#173f35]">
                Preferred Time
              </label>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] px-4 py-3 text-sm text-[#173f35] outline-none focus:border-[#173f35]"
              >

                <option value="">
                  Select a time
                </option>

                <option value="09:30 AM">
                  09:30 AM
                </option>

                <option value="10:30 AM">
                  10:30 AM
                </option>

                <option value="11:30 AM">
                  11:30 AM
                </option>

                <option value="02:00 PM">
                  02:00 PM
                </option>

                <option value="03:00 PM">
                  03:00 PM
                </option>

                <option value="04:00 PM">
                  04:00 PM
                </option>

                <option value="05:00 PM">
                  05:00 PM
                </option>

              </select>

            </div>


            {/* MESSAGE */}

            <div>

              <label className="text-xs font-semibold text-[#173f35]">
                Message
                <span className="ml-1 font-normal text-[#a09b91]">
                  (Optional)
                </span>
              </label>

              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you would like to discuss..."
                className="mt-2 w-full resize-none rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] px-4 py-3 text-sm text-[#173f35] outline-none placeholder:text-[#aaa59b] focus:border-[#173f35]"
              />

            </div>


            {/* INFO */}

            <div className="rounded-2xl bg-[#f3efe7] p-4">

              <div className="flex gap-3">

                <Clock3
                  size={17}
                  className="mt-0.5 shrink-0 text-[#c47a5a]"
                />

                <p className="text-xs leading-5 text-[#68736f]">
                  Your selected date and time are only a preference. The
                  appointment will be confirmed after the Skillset Advisory
                  team reviews your request.
                </p>

              </div>

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#173f35] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#102f28]"
            >
              Request Appointment
            </button>

          </form>

        </section>


        {/* APPOINTMENT STATUS */}

        <section>

          <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

            <div className="border-b border-[#eee9df] px-6 py-5">

              <h2 className="font-semibold text-[#173f35]">
                My Appointment Requests
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Track your appointment requests and confirmations.
              </p>

            </div>


            <div className="divide-y divide-[#eee9df]">

              {requests.length === 0 ? (

                <div className="px-6 py-12 text-center">

                  <CalendarDays
                    size={30}
                    className="mx-auto text-[#a09b91]"
                  />

                  <p className="mt-4 text-sm font-semibold text-[#173f35]">
                    No appointment requests
                  </p>

                  <p className="mt-1 text-xs text-[#8a918d]">
                    Your appointment requests will appear here.
                  </p>

                </div>

              ) : (

                requests.map((appointment, index) => (

                  <AppointmentCard
                    key={`${appointment.service}-${appointment.date}-${index}`}
                    appointment={appointment}
                  />

                ))

              )}

            </div>

          </div>


          {/* CONFIRMATION INFORMATION */}

          <div className="mt-6 rounded-3xl bg-[#173f35] p-6 text-white">

            <div className="flex gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                <MessageSquareText size={19} />
              </div>

              <div>

                <h3 className="text-sm font-semibold">
                  What happens next?
                </h3>

                <p className="mt-2 text-xs leading-5 text-white/60">
                  Our team will review your requested schedule. Once your
                  appointment is confirmed, you will receive a notification
                  through WhatsApp and email.
                </p>

              </div>

            </div>

          </div>

        </section>

      </div>

    </div>
  );
}


/* APPOINTMENT CARD */

function AppointmentCard({
  appointment,
}: {
  appointment: {
    service: string;
    date: string;
    time: string;
    status: string;
    message: string;
  };
}) {

  const isConfirmed = appointment.status === "Confirmed";

  const isRejected = appointment.status === "Rejected";

  return (
    <div className="px-6 py-5">

      <div className="flex gap-4">

        {/* STATUS ICON */}

        <div
          className={`
            flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl
            ${
              isConfirmed
                ? "bg-[#6f8f83]/10 text-[#4f8068]"
                : isRejected
                ? "bg-red-50 text-red-500"
                : "bg-[#c47a5a]/10 text-[#c47a5a]"
            }
          `}
        >

          {isConfirmed ? (
            <CheckCircle2 size={20} />
          ) : isRejected ? (
            <XCircle size={20} />
          ) : (
            <Clock3 size={20} />
          )}

        </div>


        {/* CONTENT */}

        <div className="min-w-0 flex-1">

          <div className="flex flex-wrap items-start justify-between gap-3">

            <div>

              <h3 className="text-sm font-semibold text-[#173f35]">
                {appointment.service}
              </h3>

              <p className="mt-1 text-xs text-[#68736f]">
                {appointment.date} · {appointment.time}
              </p>

            </div>


            <StatusBadge status={appointment.status} />

          </div>


          <div className="mt-4 rounded-2xl bg-[#f3efe7] p-3">

            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#a09b91]">
              Your message
            </p>

            <p className="mt-1 text-xs leading-5 text-[#68736f]">
              {appointment.message}
            </p>

          </div>


          {/* CONFIRMED MESSAGE */}

          {isConfirmed && (

            <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-[#4f8068]">

              <CheckCircle2 size={14} />

              Appointment confirmed by Skillset Advisory

            </div>

          )}


          {/* PENDING MESSAGE */}

          {appointment.status === "Pending" && (

            <div className="mt-3 text-[10px] font-medium text-[#c47a5a]">

              Waiting for Skillset Advisory confirmation

            </div>

          )}

        </div>

      </div>

    </div>
  );
}


/* STATUS BADGE */

function StatusBadge({
  status,
}: {
  status: string;
}) {

  const styles: Record<string, string> = {
    Pending:
      "bg-[#c47a5a]/10 text-[#c47a5a]",
    Confirmed:
      "bg-[#6f8f83]/10 text-[#4f8068]",
    Rejected:
      "bg-red-50 text-red-500",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
        styles[status] || "bg-gray-100 text-gray-500"
      }`}
    >
      {status}
    </span>
  );
}