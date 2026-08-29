"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Receipt,
  Settings,
  Star,
  UserRound,
  WalletCards,
  X,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/client",
    icon: LayoutDashboard,
  },
  {
    name: "My Services",
    href: "/client/services",
    icon: BriefcaseIcon,
  },
  {
    name: "Requirements",
    href: "/client/requirements",
    icon: FileText,
  },
  {
    name: "Documents",
    href: "/client/documents",
    icon: FolderOpen,
  },
  {
    name: "Quotations",
    href: "/client/quotations",
    icon: WalletCards,
  },
  {
    name: "Invoices",
    href: "/client/invoices",
    icon: Receipt,
  },
  {
    name: "Appointments",
    href: "/client/appointments",
    icon: CalendarDays,
  },
  {
    name: "Messages",
    href: "/client/messages",
    icon: MessageCircle,
  },
  {
    name: "Reviews",
    href: "/client/reviews",
    icon: Star,
  },
];

function BriefcaseIcon({
  size = 20,
  strokeWidth = 2,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
      <path d="M10 12v2h4v-2" />
    </svg>
  );
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/client") {
      return pathname === "/client";
    }

    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#f8f5ef] text-[#26322f]">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#173f35]/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-[270px]
          flex-col border-r border-[#ddd8ce] bg-[#fffdf8]
          transition-transform duration-300
          lg:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* LOGO */}
        <div className="flex h-[82px] items-center justify-between border-b border-[#eee9df] px-7">

          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="text-xl font-semibold tracking-tight text-[#173f35]"
          >
            Skillset
            <span className="text-[#c47a5a]">Advisory</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-xl p-2 text-[#68736f] hover:bg-[#f3efe7] lg:hidden"
          >
            <X size={20} />
          </button>

        </div>


        {/* PORTAL LABEL */}
        <div className="px-6 pb-3 pt-7">

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a09b91]">
            Client Portal
          </p>

        </div>


        {/* NAVIGATION */}
        <nav className="flex-1 overflow-y-auto px-4">

          <div className="space-y-1">

            {navigation.map((item) => {

              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    group flex items-center gap-3 rounded-2xl px-4 py-3
                    text-sm font-medium transition-all
                    ${
                      active
                        ? "bg-[#173f35] text-white shadow-sm"
                        : "text-[#68736f] hover:bg-[#f3efe7] hover:text-[#173f35]"
                    }
                  `}
                >

                  <Icon
                    size={19}
                    strokeWidth={active ? 2.2 : 1.8}
                  />

                  <span>{item.name}</span>

                  {/* Example notification badge */}
                  {item.name === "Requirements" && (
                    <span
                      className={`
                        ml-auto flex h-5 min-w-5 items-center justify-center
                        rounded-full px-1.5 text-[10px] font-bold
                        ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-[#c47a5a]/10 text-[#c47a5a]"
                        }
                      `}
                    >
                      3
                    </span>
                  )}

                  {item.name === "Messages" && (
                    <span
                      className={`
                        ml-auto flex h-5 min-w-5 items-center justify-center
                        rounded-full px-1.5 text-[10px] font-bold
                        ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-[#173f35] text-white"
                        }
                      `}
                    >
                      2
                    </span>
                  )}

                </Link>
              );
            })}

          </div>


          {/* DIVIDER */}
          <div className="my-5 h-px bg-[#eee9df]" />


          {/* PROFILE */}
          <Link
            href="/client/profile"
            onClick={() => setSidebarOpen(false)}
            className={`
              flex items-center gap-3 rounded-2xl px-4 py-3
              text-sm font-medium transition
              ${
                isActive("/client/profile")
                  ? "bg-[#173f35] text-white"
                  : "text-[#68736f] hover:bg-[#f3efe7] hover:text-[#173f35]"
              }
            `}
          >
            <UserRound size={19} />

            <span>My Profile</span>

          </Link>


          {/* SETTINGS */}
          <button
            className="mt-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[#68736f] transition hover:bg-[#f3efe7] hover:text-[#173f35]"
          >
            <Settings size={19} />

            <span>Settings</span>

          </button>

        </nav>


        {/* SIDEBAR BOTTOM */}
        <div className="border-t border-[#eee9df] p-4">

          <div className="rounded-2xl bg-[#f3efe7] p-4">

            <p className="text-xs font-semibold text-[#173f35]">
              Need assistance?
            </p>

            <p className="mt-1 text-[11px] leading-5 text-[#68736f]">
              Our team is here to help with your services.
            </p>

            <Link
              href="/client/messages"
              onClick={() => setSidebarOpen(false)}
              className="mt-3 inline-flex text-xs font-bold text-[#c47a5a] hover:text-[#173f35]"
            >
              Contact advisor →
            </Link>

          </div>


          <button
            className="mt-3 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[#68736f] transition hover:bg-[#f3efe7] hover:text-[#c47a5a]"
          >
            <LogOut size={19} />

            <span>Logout</span>

          </button>

        </div>

      </aside>


      {/* MAIN AREA */}
      <div className="lg:pl-[270px]">

        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#ddd8ce] bg-[#fffdf8]/95 px-5 backdrop-blur-md sm:px-7 lg:px-9">

          {/* LEFT */}
          <div className="flex items-center gap-3">

            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2.5 text-[#68736f] hover:bg-[#f3efe7] lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="lg:hidden">

              <Link
                href="/"
                className="text-lg font-semibold tracking-tight text-[#173f35]"
              >
                Skillset
                <span className="text-[#c47a5a]">Advisory</span>
              </Link>

            </div>

            <div className="hidden lg:block">

              <p className="text-xs text-[#a09b91]">
                Client Portal
              </p>

              <p className="text-sm font-semibold text-[#173f35]">
                Manage your services
              </p>

            </div>

          </div>


          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* NOTIFICATION */}
            <button
              className="relative rounded-xl p-2.5 text-[#68736f] transition hover:bg-[#f3efe7] hover:text-[#173f35]"
              aria-label="Notifications"
            >

              <Bell size={20} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#c47a5a] ring-2 ring-[#fffdf8]" />

            </button>


            {/* PROFILE */}
            <div className="relative">

              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-2xl p-1.5 pr-2 transition hover:bg-[#f3efe7]"
              >

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#173f35] text-sm font-bold text-white">
                  Y
                </div>

                <div className="hidden text-left sm:block">

                  <p className="text-xs font-semibold text-[#173f35]">
                    Client
                  </p>

                  <p className="text-[10px] text-[#8a918d]">
                    Client Account
                  </p>

                </div>

                <ChevronDown
                  size={15}
                  className={`hidden text-[#8a918d] transition sm:block ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />

              </button>


              {/* PROFILE DROPDOWN */}
              {profileOpen && (
                <div className="absolute right-0 top-14 w-52 rounded-2xl border border-[#ddd8ce] bg-[#fffdf8] p-2 shadow-xl shadow-[#173f35]/10">

                  <Link
                    href="/client/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#68736f] hover:bg-[#f3efe7] hover:text-[#173f35]"
                  >
                    <UserRound size={17} />
                    My Profile
                  </Link>

                  <button
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#68736f] hover:bg-[#f3efe7] hover:text-[#c47a5a]"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>

                </div>
              )}

            </div>

          </div>

        </header>


        {/* PAGE CONTENT */}
        <main className="min-h-[calc(100vh-82px)] p-5 sm:p-7 lg:p-9">
          {children}
        </main>

      </div>

    </div>
  );
}