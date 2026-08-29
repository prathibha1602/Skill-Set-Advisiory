"use client";

import {
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Search,
} from "lucide-react";
import { useState } from "react";

const documents = [
  {
    name: "PAN Card.pdf",
    service: "GST Registration",
    submitted: "21 Aug 2026",
    size: "840 KB",
    status: "Verified",
  },
  {
    name: "Aadhaar Card.pdf",
    service: "GST Registration",
    submitted: "21 Aug 2026",
    size: "1.1 MB",
    status: "Verified",
  },
  {
    name: "Bank Statement.pdf",
    service: "GST Registration",
    submitted: "21 Aug 2026",
    size: "2.4 MB",
    status: "Verified",
  },
  {
    name: "Address Proof.pdf",
    service: "GST Registration",
    submitted: "27 Aug 2026",
    size: "950 KB",
    status: "Under Review",
  },
  {
    name: "Form 16.pdf",
    service: "Income Tax Filing",
    submitted: "25 Aug 2026",
    size: "620 KB",
    status: "Verified",
  },
];

export default function DocumentsPage() {
  const [search, setSearch] = useState("");

  const filteredDocuments = documents.filter(
    (document) =>
      document.name.toLowerCase().includes(search.toLowerCase()) ||
      document.service.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl">

      {/* HEADER */}

      <div>

        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c47a5a]">
          Documents
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-[#173f35]">
          My Documents
        </h1>

        <p className="mt-2 text-sm text-[#68736f]">
          View documents submitted for your services and their verification
          status.
        </p>

      </div>


      {/* SEARCH */}

      <div className="relative mt-8 max-w-md">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
        />

        <input
          type="text"
          placeholder="Search documents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] py-3 pl-11 pr-4 text-sm outline-none placeholder:text-[#aaa59b] focus:border-[#173f35]"
        />

      </div>


      {/* DOCUMENTS */}

      <div className="mt-6 overflow-hidden rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="hidden grid-cols-[1.5fr_1fr_1fr_120px] gap-4 border-b border-[#eee9df] px-6 py-4 text-[10px] font-semibold uppercase tracking-wide text-[#a09b91] sm:grid">
          <span>Document</span>
          <span>Service</span>
          <span>Status</span>
          <span>Submitted</span>
        </div>


        {filteredDocuments.map((document) => (

          <div
            key={document.name}
            className="grid gap-4 border-b border-[#eee9df] px-6 py-5 last:border-0 sm:grid-cols-[1.5fr_1fr_1fr_120px] sm:items-center"
          >

            {/* DOCUMENT */}

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3efe7] text-[#173f35]">
                <FileText size={18} />
              </div>

              <div>

                <p className="text-xs font-semibold text-[#173f35]">
                  {document.name}
                </p>

                <p className="mt-1 text-[10px] text-[#a09b91]">
                  {document.size}
                </p>

              </div>

            </div>


            {/* SERVICE */}

            <div>

              <p className="text-[10px] uppercase tracking-wide text-[#a09b91] sm:hidden">
                Service
              </p>

              <p className="mt-1 text-xs font-medium text-[#68736f] sm:mt-0">
                {document.service}
              </p>

            </div>


            {/* STATUS */}

            <div>

              <p className="text-[10px] uppercase tracking-wide text-[#a09b91] sm:hidden">
                Status
              </p>

              <div className="mt-1 flex items-center gap-2 sm:mt-0">

                {document.status === "Verified" ? (
                  <CheckCircle2
                    size={15}
                    className="text-[#4f8068]"
                  />
                ) : (
                  <Clock3
                    size={15}
                    className="text-[#c47a5a]"
                  />
                )}

                <span
                  className={`text-xs font-semibold ${
                    document.status === "Verified"
                      ? "text-[#4f8068]"
                      : "text-[#c47a5a]"
                  }`}
                >
                  {document.status}
                </span>

              </div>

            </div>


            {/* DATE + DOWNLOAD */}

            <div className="flex items-center justify-between sm:block">

              <div>

                <p className="text-[10px] uppercase tracking-wide text-[#a09b91] sm:hidden">
                  Submitted
                </p>

                <p className="mt-1 text-xs text-[#68736f] sm:mt-0">
                  {document.submitted}
                </p>

              </div>

              <button
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#68736f] hover:bg-[#f3efe7] hover:text-[#173f35]"
                title="Download document"
              >
                <Download size={16} />
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}