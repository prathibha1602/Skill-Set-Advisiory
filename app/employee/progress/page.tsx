
"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock3,
  FileText,
  Search,
} from "lucide-react";

const initialServices = [
  {
    id: 1,
    client: "Arun Kumar",
    initials: "AK",
    service: "GST Registration",
    progress: 75,
    status: "In Progress",
    lastUpdated: "30 Aug 2026",
    modules: [
      { name: "Application Preparation", completed: true },
      { name: "Document Verification", completed: true },
      { name: "GST Application Submission", completed: true },
      { name: "Government Verification", completed: false },
      { name: "GST Certificate", completed: false },
    ],
  },
  {
    id: 2,
    client: "Priya Sharma",
    initials: "PS",
    service: "Income Tax Filing",
    progress: 60,
    status: "In Progress",
    lastUpdated: "29 Aug 2026",
    modules: [
      { name: "Document Collection", completed: true },
      { name: "Income Verification", completed: true },
      { name: "Tax Calculation", completed: true },
      { name: "Return Preparation", completed: false },
      { name: "ITR Submission", completed: false },
    ],
  },
  {
    id: 3,
    client: "Rahul Enterprises",
    initials: "RE",
    service: "Business Registration",
    progress: 40,
    status: "In Progress",
    lastUpdated: "28 Aug 2026",
    modules: [
      { name: "Business Details Collection", completed: true },
      { name: "Document Verification", completed: true },
      { name: "Application Preparation", completed: false },
      { name: "Government Submission", completed: false },
      { name: "Registration Certificate", completed: false },
    ],
  },
  {
    id: 4,
    client: "Meena Raj",
    initials: "MR",
    service: "GST Registration",
    progress: 100,
    status: "Completed",
    lastUpdated: "27 Aug 2026",
    modules: [
      { name: "Application Preparation", completed: true },
      { name: "Document Verification", completed: true },
      { name: "GST Application Submission", completed: true },
      { name: "Government Verification", completed: true },
      { name: "GST Certificate", completed: true },
    ],
  },
];

export default function EmployeeProgressPage() {
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(1);

  const filteredServices = services.filter(
    (service) =>
      service.client.toLowerCase().includes(search.toLowerCase()) ||
      service.service.toLowerCase().includes(search.toLowerCase())
  );

  const toggleModule = (serviceId: number, moduleIndex: number) => {
    setServices((currentServices) =>
      currentServices.map((service) => {
        if (service.id !== serviceId) {
          return service;
        }

        const updatedModules = service.modules.map((module, index) =>
          index === moduleIndex
            ? { ...module, completed: !module.completed }
            : module
        );

        const completedCount = updatedModules.filter(
          (module) => module.completed
        ).length;

        const progress = Math.round(
          (completedCount / updatedModules.length) * 100
        );

        return {
          ...service,
          modules: updatedModules,
          progress,
          status: progress === 100 ? "Completed" : "In Progress",
          lastUpdated: "30 Aug 2026",
        };
      })
    );
  };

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
          Service Progress
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68736f]">
          Track your assigned services and update the progress of each
          service module.
        </p>
      </section>


      {/* ========================================= */}
      {/* SUMMARY */}
      {/* ========================================= */}

      <section className="grid gap-4 sm:grid-cols-3">

        {/* ACTIVE SERVICES */}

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
              <Clock3 size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                03
              </p>

              <p className="text-xs text-[#8a918d]">
                Active Services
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
                rounded-2xl bg-[#e8f1eb] text-[#35634f]
              "
            >
              <CheckCircle2 size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                01
              </p>

              <p className="text-xs text-[#8a918d]">
                Completed
              </p>

            </div>

          </div>

        </div>


        {/* TOTAL MODULES */}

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
              <FileText size={21} />
            </div>

            <div>

              <p className="text-2xl font-semibold text-[#173f35]">
                20
              </p>

              <p className="text-xs text-[#8a918d]">
                Total Modules
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* SEARCH */}
      {/* ========================================= */}

      <section
        className="
          rounded-3xl border border-[#e3ded4]
          bg-[#fffdf8] p-4
          shadow-sm shadow-[#173f35]/5
        "
      >

        <div className="relative">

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
            placeholder="Search client or service..."
            className="
              w-full rounded-2xl
              border border-[#ddd8ce]
              bg-[#f8f5ef]
              py-3 pl-11 pr-4
              text-sm text-[#26322f]
              outline-none transition
              placeholder:text-[#a09b91]
              focus:border-[#173f35]
              focus:bg-[#fffdf8]
            "
          />

        </div>

      </section>


      {/* ========================================= */}
      {/* SERVICE LIST */}
      {/* ========================================= */}

      <section className="space-y-4">

        {filteredServices.length === 0 ? (

          <div
            className="
              rounded-3xl border border-[#e3ded4]
              bg-[#fffdf8] px-6 py-14 text-center
            "
          >

            <Search
              size={30}
              className="mx-auto text-[#a09b91]"
            />

            <p className="mt-3 text-sm font-semibold text-[#173f35]">
              No services found
            </p>

          </div>

        ) : (

          filteredServices.map((service) => {

            const isExpanded = expanded === service.id;

            return (
              <div
                key={service.id}
                className="
                  overflow-hidden rounded-3xl
                  border border-[#e3ded4]
                  bg-[#fffdf8]
                  shadow-sm shadow-[#173f35]/5
                "
              >

                {/* SERVICE HEADER */}

                <button
                  onClick={() =>
                    setExpanded(isExpanded ? null : service.id)
                  }
                  className="
                    flex w-full flex-col gap-5
                    p-5 text-left transition
                    hover:bg-[#fdfaf4]
                    sm:p-6
                  "
                >

                  <div className="flex items-center justify-between gap-4">

                    {/* CLIENT */}

                    <div className="flex items-center gap-3">

                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-2xl bg-[#173f35]
                          text-xs font-bold text-white
                        "
                      >
                        {service.initials}
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-[#26322f]">
                          {service.client}
                        </p>

                        <p className="mt-1 text-xs text-[#8a918d]">
                          {service.service}
                        </p>

                      </div>

                    </div>


                    {/* RIGHT */}

                    <div className="flex items-center gap-4">

                      <span
                        className={`
                          hidden rounded-full px-3 py-1.5
                          text-[10px] font-semibold sm:inline-flex
                          ${
                            service.status === "Completed"
                              ? "bg-[#e8f1eb] text-[#35634f]"
                              : "bg-[#f8eee8] text-[#a85f43]"
                          }
                        `}
                      >
                        {service.status}
                      </span>

                      <ChevronDown
                        size={19}
                        className={`
                          text-[#8a918d] transition-transform
                          ${isExpanded ? "rotate-180" : ""}
                        `}
                      />

                    </div>

                  </div>


                  {/* PROGRESS */}

                  <div>

                    <div className="mb-2 flex items-center justify-between">

                      <span className="text-[10px] font-medium text-[#8a918d]">
                        Service Progress
                      </span>

                      <span className="text-xs font-bold text-[#173f35]">
                        {service.progress}%
                      </span>

                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#eee9df]">

                      <div
                        className="
                          h-full rounded-full
                          bg-[#173f35]
                          transition-all duration-500
                        "
                        style={{
                          width: `${service.progress}%`,
                        }}
                      />

                    </div>

                    <p className="mt-2 text-[10px] text-[#a09b91]">
                      Last updated {service.lastUpdated}
                    </p>

                  </div>

                </button>


                {/* MODULES */}

                {isExpanded && (

                  <div className="border-t border-[#eee9df] bg-[#fdfaf4] p-5 sm:p-6">

                    <div className="mb-4">

                      <p className="text-sm font-semibold text-[#173f35]">
                        Service Modules
                      </p>

                      <p className="mt-1 text-xs text-[#8a918d]">
                        Mark a module as completed when the work is finished.
                      </p>

                    </div>


                    <div className="space-y-2">

                      {service.modules.map((module, index) => (

                        <button
                          key={module.name}
                          onClick={() =>
                            toggleModule(service.id, index)
                          }
                          className="
                            flex w-full items-center
                            gap-3 rounded-2xl
                            border border-[#e3ded4]
                            bg-[#fffdf8]
                            px-4 py-3.5
                            text-left transition
                            hover:border-[#cfc8bb]
                          "
                        >

                          {module.completed ? (

                            <CheckCircle2
                              size={20}
                              className="shrink-0 text-[#35634f]"
                            />

                          ) : (

                            <Circle
                              size={20}
                              className="shrink-0 text-[#b1aaa0]"
                            />

                          )}

                          <span
                            className={`
                              text-sm
                              ${
                                module.completed
                                  ? "font-medium text-[#35634f]"
                                  : "text-[#68736f]"
                              }
                            `}
                          >
                            {module.name}
                          </span>

                          <span
                            className={`
                              ml-auto text-[10px] font-semibold
                              ${
                                module.completed
                                  ? "text-[#35634f]"
                                  : "text-[#a09b91]"
                              }
                            `}
                          >
                            {module.completed
                              ? "Completed"
                              : "Pending"}
                          </span>

                        </button>

                      ))}

                    </div>


                    {/* UPDATE NOTE */}

                    <div
                      className="
                        mt-5 rounded-2xl
                        border border-[#e3ded4]
                        bg-[#fffdf8] p-4
                      "
                    >

                      <p className="text-xs font-semibold text-[#173f35]">
                        Progress visibility
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-[#8a918d]">
                        Completed modules will be visible to the client in
                        their Client Portal.
                      </p>

                    </div>

                  </div>

                )}

              </div>
            );

          })

        )}

      </section>

    </div>
  );
}
