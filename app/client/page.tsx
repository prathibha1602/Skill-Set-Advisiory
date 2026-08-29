import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MoreHorizontal,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    name: "GST Registration",
    status: "In Progress",
    progress: 75,
    employee: "Priya S.",
  },
  {
    name: "Income Tax Filing",
    status: "In Progress",
    progress: 45,
    employee: "Arun K.",
  },
  {
    name: "Accounting & Bookkeeping",
    status: "Almost Complete",
    progress: 90,
    employee: "Meena R.",
  },
];

export default function ClientDashboard() {
  return (
    <div className="mx-auto max-w-7xl">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

        <div>

          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c47a5a]">
            Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#173f35] sm:text-4xl">
            Good afternoon 👋
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#68736f]">
            Here&apos;s an overview of your services and recent activity.
          </p>

        </div>


        <Link
          href="/services"
          className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[#173f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#102f28]"
        >
          Explore Services
          <ArrowRight size={16} />
        </Link>

      </div>


      {/* STAT CARDS */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Active */}
        <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

          <div className="flex items-center justify-between">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#173f35]/10 text-[#173f35]">
              <TrendingUp size={21} />
            </div>

            <span className="text-xs font-medium text-[#4f8068]">
              Active
            </span>

          </div>

          <p className="mt-5 text-3xl font-semibold text-[#173f35]">
            03
          </p>

          <p className="mt-1 text-sm text-[#68736f]">
            Active services
          </p>

        </div>


        {/* Requirements */}
        <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

          <div className="flex items-center justify-between">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c47a5a]/10 text-[#c47a5a]">
              <FileText size={21} />
            </div>

            <span className="text-xs font-medium text-[#c47a5a]">
              Action needed
            </span>

          </div>

          <p className="mt-5 text-3xl font-semibold text-[#173f35]">
            03
          </p>

          <p className="mt-1 text-sm text-[#68736f]">
            Pending requirements
          </p>

        </div>


        {/* Appointment */}
        <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

          <div className="flex items-center justify-between">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d8b56a]/15 text-[#a0782f]">
              <CalendarDays size={21} />
            </div>

            <span className="text-xs font-medium text-[#68736f]">
              Upcoming
            </span>

          </div>

          <p className="mt-5 text-3xl font-semibold text-[#173f35]">
            02
          </p>

          <p className="mt-1 text-sm text-[#68736f]">
            Appointments
          </p>

        </div>


        {/* Completed */}
        <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

          <div className="flex items-center justify-between">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6f8f83]/15 text-[#4f8068]">
              <CheckCircle2 size={21} />
            </div>

            <span className="text-xs font-medium text-[#4f8068]">
              Completed
            </span>

          </div>

          <p className="mt-5 text-3xl font-semibold text-[#173f35]">
            08
          </p>

          <p className="mt-1 text-sm text-[#68736f]">
            Services completed
          </p>

        </div>

      </div>


      {/* MAIN GRID */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">


        {/* SERVICES */}
        <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

          <div className="flex items-center justify-between border-b border-[#eee9df] px-5 py-5 sm:px-6">

            <div>

              <h2 className="font-semibold text-[#173f35]">
                My Services
              </h2>

              <p className="mt-1 text-xs text-[#8a918d]">
                Track the progress of your active services
              </p>

            </div>

            <Link
              href="/client/services"
              className="text-xs font-semibold text-[#c47a5a] hover:text-[#173f35]"
            >
              View all
            </Link>

          </div>


          <div className="divide-y divide-[#eee9df]">

            {services.map((service) => (
              <div
                key={service.name}
                className="p-5 sm:p-6"
              >

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h3 className="text-sm font-semibold text-[#173f35]">
                      {service.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#8a918d]">
                      Advisor: {service.employee}
                    </p>

                  </div>

                  <span className="rounded-full bg-[#6f8f83]/10 px-3 py-1 text-[10px] font-semibold text-[#4f8068]">
                    {service.status}
                  </span>

                </div>


                <div className="mt-5">

                  <div className="mb-2 flex justify-between text-xs">

                    <span className="text-[#8a918d]">
                      Progress
                    </span>

                    <span className="font-semibold text-[#173f35]">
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


        {/* RIGHT COLUMN */}
        <div className="space-y-6">


          {/* NEXT APPOINTMENT */}
          <section className="rounded-3xl bg-[#173f35] p-6 text-white">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c9a45c]">
                  Next Appointment
                </p>

                <h2 className="mt-3 text-xl font-semibold">
                  Consultation with Advisor
                </h2>

              </div>

              <CalendarDays
                size={21}
                className="text-[#c9a45c]"
              />

            </div>


            <div className="mt-6 flex items-center gap-3">

              <div className="rounded-2xl bg-white/10 px-4 py-3 text-center">

                <p className="text-xs text-white/50">
                  AUG
                </p>

                <p className="text-2xl font-semibold">
                  29
                </p>

              </div>

              <div>

                <p className="text-sm font-medium">
                  11:30 AM
                </p>

                <p className="mt-1 text-xs text-white/50">
                  Online consultation
                </p>

              </div>

            </div>


            <Link
              href="/client/appointments"
              className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-bold text-[#173f35] hover:bg-[#f5f2eb]"
            >
              View appointment
              <ArrowRight size={15} />
            </Link>

          </section>


          {/* RECENT ACTIVITY */}
          <section className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

            <div className="flex items-center justify-between border-b border-[#eee9df] px-5 py-5">

              <h2 className="font-semibold text-[#173f35]">
                Recent Activity
              </h2>

              <button className="text-[#8a918d] hover:text-[#173f35]">
                <MoreHorizontal size={19} />
              </button>

            </div>


            <div className="space-y-5 p-5">

              <Activity
                icon={<CheckCircle2 size={17} />}
                title="Document verified"
                description="GST registration document verified"
                time="2 hours ago"
              />

              <Activity
                icon={<FileText size={17} />}
                title="New requirement"
                description="Bank statement requested"
                time="Yesterday"
              />

              <Activity
                icon={<Clock3 size={17} />}
                title="Progress updated"
                description="Income Tax Filing reached 45%"
                time="2 days ago"
              />

            </div>

          </section>

        </div>

      </div>

    </div>
  );
}


function Activity({
  icon,
  title,
  description,
  time,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex gap-3">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#173f35]/10 text-[#173f35]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <div className="flex items-start justify-between gap-3">

          <p className="text-xs font-semibold text-[#173f35]">
            {title}
          </p>

          <span className="shrink-0 text-[10px] text-[#a09b91]">
            {time}
          </span>

        </div>

        <p className="mt-1 text-xs leading-5 text-[#68736f]">
          {description}
        </p>

      </div>

    </div>
  );
}