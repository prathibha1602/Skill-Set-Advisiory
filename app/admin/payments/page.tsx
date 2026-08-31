"use client";

import {
  Banknote,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Pencil,
  Plus,
  Search,
  Wallet,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type Payment = {
  id: string;
  client: string;
  service: string;
  rate: number;
  received: number;
  mode: string;
  date: string;
};

const initialPayments: Payment[] = [
  {
    id: "PAY001",
    client: "Arun Kumar",
    service: "GST Filing",
    rate: 5000,
    received: 3000,
    mode: "UPI",
    date: "20 Aug 2026",
  },
  {
    id: "PAY002",
    client: "Meena Sharma",
    service: "Accounting & Bookkeeping",
    rate: 8000,
    received: 8000,
    mode: "Cash",
    date: "21 Aug 2026",
  },
  {
    id: "PAY003",
    client: "Suresh Kumar",
    service: "Tax Consultation",
    rate: 3500,
    received: 1500,
    mode: "Bank Transfer",
    date: "22 Aug 2026",
  },
  {
    id: "PAY004",
    client: "Lakshmi Devi",
    service: "Income Tax Return",
    rate: 2500,
    received: 2500,
    mode: "UPI",
    date: "24 Aug 2026",
  },
  {
    id: "PAY005",
    client: "Priya Nair",
    service: "GST Registration",
    rate: 4000,
    received: 2000,
    mode: "Bank Transfer",
    date: "26 Aug 2026",
  },
];

const emptyForm = {
  client: "",
  service: "",
  rate: "",
  received: "",
  mode: "UPI",
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filteredPayments = useMemo(() => {
    const value = search.toLowerCase();

    return payments.filter(
      (payment) =>
        payment.client.toLowerCase().includes(value) ||
        payment.service.toLowerCase().includes(value) ||
        payment.id.toLowerCase().includes(value)
    );
  }, [payments, search]);

  const totalRate = payments.reduce(
    (total, payment) => total + payment.rate,
    0
  );

  const totalReceived = payments.reduce(
    (total, payment) => total + payment.received,
    0
  );

  const totalPending = totalRate - totalReceived;

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (payment: Payment) => {
    setEditingId(payment.id);

    setForm({
      client: payment.client,
      service: payment.service,
      rate: String(payment.rate),
      received: String(payment.received),
      mode: payment.mode,
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const rate = Number(form.rate);
    const received = Number(form.received);

    if (!form.client || !form.service || !rate || received < 0) {
      return;
    }

    if (received > rate) {
      alert("Received amount cannot be greater than the service rate.");
      return;
    }

    if (editingId) {
      setPayments((current) =>
        current.map((payment) =>
          payment.id === editingId
            ? {
                ...payment,
                client: form.client,
                service: form.service,
                rate,
                received,
                mode: form.mode,
              }
            : payment
        )
      );
    } else {
      const newPayment: Payment = {
        id: `PAY${String(payments.length + 1).padStart(3, "0")}`,
        client: form.client,
        service: form.service,
        rate,
        received,
        mode: form.mode,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setPayments((current) => [newPayment, ...current]);
    }

    closeModal();
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a09b91]">
            Administration
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#173f35] sm:text-3xl">
            Payments
          </h1>

          <p className="mt-2 text-sm text-[#68736f]">
            Manually record and manage client payments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="
            inline-flex items-center justify-center gap-2
            rounded-2xl bg-[#173f35]
            px-5 py-3
            text-sm font-semibold text-white
            transition hover:bg-[#0f332b]
          "
        >
          <Plus size={17} />
          Add Payment
        </button>

      </div>


      {/* SUMMARY */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <SummaryCard
          title="Total Billing"
          value={formatCurrency(totalRate)}
          icon={IndianRupee}
        />

        <SummaryCard
          title="Amount Received"
          value={formatCurrency(totalReceived)}
          icon={CheckCircle2}
        />

        <SummaryCard
          title="Amount Pending"
          value={formatCurrency(totalPending)}
          icon={Wallet}
        />

        <SummaryCard
          title="Transactions"
          value={String(payments.length)}
          icon={Banknote}
        />

      </div>


      {/* SEARCH */}

      <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

        <div className="relative w-full lg:max-w-md">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b91]"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, service or payment ID..."
            className="
              h-11 w-full rounded-2xl
              border border-[#ddd8ce]
              bg-[#faf7f1]
              pl-11 pr-4
              text-sm text-[#26322f]
              outline-none
              placeholder:text-[#aaa59c]
              focus:border-[#173f35]
              focus:bg-[#fffdf8]
            "
          />

        </div>

      </div>


      {/* PAYMENTS TABLE */}

      <section className="overflow-hidden rounded-3xl border border-[#ddd8ce] bg-[#fffdf8]">

        <div className="border-b border-[#eee9df] px-5 py-5 sm:px-6">

          <h2 className="text-base font-semibold text-[#173f35]">
            Payment Records
          </h2>

          <p className="mt-1 text-xs text-[#8a918d]">
            {filteredPayments.length} transaction
            {filteredPayments.length !== 1 ? "s" : ""}
          </p>

        </div>


        {/* DESKTOP */}

        <div className="hidden overflow-x-auto md:block">

          <table className="w-full">

            <thead>

              <tr className="border-b border-[#eee9df] bg-[#faf7f1]">

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Client
                </th>

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Service / Product
                </th>

                <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Rate
                </th>

                <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Received
                </th>

                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Mode
                </th>

                <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Pending
                </th>

                <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-[#a09b91]">
                  Action
                </th>

              </tr>

            </thead>


            <tbody className="divide-y divide-[#eee9df]">

              {filteredPayments.map((payment) => {

                const pending = payment.rate - payment.received;

                return (
                  <tr
                    key={payment.id}
                    className="transition hover:bg-[#faf7f1]"
                  >

                    {/* CLIENT */}

                    <td className="px-6 py-5">

                      <p className="text-sm font-semibold text-[#173f35]">
                        {payment.client}
                      </p>

                      <p className="mt-1 text-[11px] text-[#8a918d]">
                        {payment.id}
                      </p>

                    </td>


                    {/* SERVICE */}

                    <td className="px-6 py-5">

                      <p className="text-sm text-[#26322f]">
                        {payment.service}
                      </p>

                      <p className="mt-1 text-[11px] text-[#a09b91]">
                        {payment.date}
                      </p>

                    </td>


                    {/* RATE */}

                    <td className="px-6 py-5 text-right">

                      <p className="text-sm font-medium text-[#26322f]">
                        {formatCurrency(payment.rate)}
                      </p>

                    </td>


                    {/* RECEIVED */}

                    <td className="px-6 py-5 text-right">

                      <p className="text-sm font-semibold text-[#173f35]">
                        {formatCurrency(payment.received)}
                      </p>

                    </td>


                    {/* MODE */}

                    <td className="px-6 py-5">

                      <span className="inline-flex items-center gap-2 rounded-xl bg-[#f3efe7] px-3 py-2 text-xs font-medium text-[#68736f]">
                        <CreditCard size={13} />
                        {payment.mode}
                      </span>

                    </td>


                    {/* PENDING */}

                    <td className="px-6 py-5 text-right">

                      <span
                        className={`
                          inline-flex rounded-full px-3 py-1.5
                          text-xs font-bold
                          ${
                            pending === 0
                              ? "bg-[#173f35]/10 text-[#173f35]"
                              : "bg-[#c47a5a]/10 text-[#a85f42]"
                          }
                        `}
                      >
                        {formatCurrency(pending)}
                      </span>

                    </td>


                    {/* EDIT */}

                    <td className="px-6 py-5 text-right">

                      <button
                        onClick={() => openEditModal(payment)}
                        className="
                          inline-flex items-center gap-2
                          rounded-xl bg-[#f3efe7]
                          px-3.5 py-2.5
                          text-xs font-semibold text-[#173f35]
                          transition hover:bg-[#173f35] hover:text-white
                        "
                      >
                        <Pencil size={13} />
                        Edit
                      </button>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>


        {/* MOBILE */}

        <div className="divide-y divide-[#eee9df] md:hidden">

          {filteredPayments.map((payment) => {

            const pending = payment.rate - payment.received;

            return (
              <div
                key={payment.id}
                className="space-y-4 p-5"
              >

                <div className="flex items-start justify-between gap-3">

                  <div>
                    <p className="text-sm font-semibold text-[#173f35]">
                      {payment.client}
                    </p>

                    <p className="mt-1 text-xs text-[#68736f]">
                      {payment.service}
                    </p>

                    <p className="mt-1 text-[10px] text-[#a09b91]">
                      {payment.id} · {payment.date}
                    </p>
                  </div>

                  <span
                    className={`
                      rounded-full px-2.5 py-1 text-[10px] font-bold
                      ${
                        pending === 0
                          ? "bg-[#173f35]/10 text-[#173f35]"
                          : "bg-[#c47a5a]/10 text-[#a85f42]"
                      }
                    `}
                  >
                    {pending === 0 ? "Paid" : "Pending"}
                  </span>

                </div>


                <div className="grid grid-cols-3 gap-3">

                  <PaymentValue
                    label="Rate"
                    value={formatCurrency(payment.rate)}
                  />

                  <PaymentValue
                    label="Received"
                    value={formatCurrency(payment.received)}
                  />

                  <PaymentValue
                    label="Pending"
                    value={formatCurrency(pending)}
                  />

                </div>


                <div className="flex items-center justify-between">

                  <span className="rounded-xl bg-[#f3efe7] px-3 py-2 text-xs text-[#68736f]">
                    {payment.mode}
                  </span>

                  <button
                    onClick={() => openEditModal(payment)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#173f35] px-3 py-2.5 text-xs font-semibold text-white"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>

                </div>

              </div>
            );
          })}

        </div>


        {filteredPayments.length === 0 && (
          <div className="px-6 py-16 text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#a09b91]">
              <Banknote size={22} />
            </div>

            <h3 className="mt-4 text-sm font-semibold text-[#173f35]">
              No payment records found
            </h3>

            <p className="mt-1 text-xs text-[#8a918d]">
              Try changing your search.
            </p>

          </div>
        )}

      </section>


      {/* ADD / EDIT MODAL */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#173f35]/30 p-4 backdrop-blur-sm">

          <div className="w-full max-w-lg rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#eee9df] px-6 py-5">

              <div>
                <h2 className="text-lg font-semibold text-[#173f35]">
                  {editingId ? "Edit Payment" : "Add Payment"}
                </h2>

                <p className="mt-1 text-xs text-[#8a918d]">
                  Enter the payment details manually.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3efe7] text-[#68736f] transition hover:bg-[#eee9df]"
              >
                <X size={17} />
              </button>

            </div>


            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >

              <FormField
                label="Client"
                value={form.client}
                onChange={(value) =>
                  setForm({ ...form, client: value })
                }
                placeholder="Enter client name"
              />

              <FormField
                label="Service / Product Sold"
                value={form.service}
                onChange={(value) =>
                  setForm({ ...form, service: value })
                }
                placeholder="e.g. GST Filing"
              />


              <div className="grid gap-4 sm:grid-cols-2">

                <FormField
                  label="Rate"
                  type="number"
                  value={form.rate}
                  onChange={(value) =>
                    setForm({ ...form, rate: value })
                  }
                  placeholder="0"
                />

                <FormField
                  label="Payment Received"
                  type="number"
                  value={form.received}
                  onChange={(value) =>
                    setForm({ ...form, received: value })
                  }
                  placeholder="0"
                />

              </div>


              <div>

                <label className="mb-2 block text-xs font-semibold text-[#26322f]">
                  Payment Mode
                </label>

                <select
                  value={form.mode}
                  onChange={(e) =>
                    setForm({ ...form, mode: e.target.value })
                  }
                  className="
                    h-11 w-full rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#faf7f1]
                    px-4
                    text-sm text-[#26322f]
                    outline-none
                    focus:border-[#173f35]
                  "
                >
                  <option>UPI</option>
                  <option>Cash</option>
                  <option>Bank Transfer</option>
                  <option>Card</option>
                  <option>Cheque</option>
                  <option>Other</option>
                </select>

              </div>


              {Number(form.rate) > 0 && (

                <div className="rounded-2xl bg-[#f3efe7] p-4">

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-[#68736f]">
                      Pending Amount
                    </span>

                    <span className="text-base font-bold text-[#173f35]">
                      {formatCurrency(
                        Math.max(
                          Number(form.rate) -
                            Number(form.received || 0),
                          0
                        )
                      )}
                    </span>

                  </div>

                </div>

              )}


              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl bg-[#f3efe7] px-4 py-2.5 text-xs font-semibold text-[#68736f]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#173f35] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  {editingId ? "Save Changes" : "Add Payment"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}


/* ========================================= */
/* COMPONENTS */
/* ========================================= */

function SummaryCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs text-[#8a918d]">
            {title}
          </p>

          <p className="mt-2 text-xl font-semibold text-[#173f35]">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3efe7] text-[#173f35]">
          <Icon size={20} />
        </div>

      </div>

    </div>
  );
}


function PaymentValue({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-[10px] text-[#a09b91]">
        {label}
      </p>

      <p className="mt-1 text-xs font-semibold text-[#173f35]">
        {value}
      </p>
    </div>
  );
}


function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>

      <label className="mb-2 block text-xs font-semibold text-[#26322f]">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        min={type === "number" ? "0" : undefined}
        className="
          h-11 w-full rounded-2xl
          border border-[#ddd8ce]
          bg-[#faf7f1]
          px-4
          text-sm text-[#26322f]
          outline-none
          placeholder:text-[#aaa59c]
          focus:border-[#173f35]
        "
      />

    </div>
  );
}