"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  UsersRound,
    Wallet,
  X,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Employees",
    href: "/admin/employees",
    icon: UsersRound,
  },
  {
    name: "Clients",
    href: "/admin/clients",
    icon: UserRound,
  },
  {
    name: "Client Requests",
    href: "/admin/client-requests",
    icon: ClipboardList,
  },
  {
    name: "Payments",
    href: "/admin/payments",
    icon: Wallet,
  },

];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#f8f5ef] text-[#26322f]">

      {/* ========================================= */}
      {/* MOBILE OVERLAY */}
      {/* ========================================= */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#173f35]/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ========================================= */}
      {/* SIDEBAR */}
      {/* ========================================= */}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-[270px]
          flex-col border-r border-[#ddd8ce] bg-[#fffdf8]
          transition-transform duration-300
          lg:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* ========================================= */}
        {/* LOGO */}
        {/* ========================================= */}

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
            className="rounded-xl p-2 text-[#68736f] transition hover:bg-[#f3efe7] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

        </div>

        {/* ========================================= */}
        {/* ADMIN PORTAL LABEL */}
        {/* ========================================= */}

        <div className="px-6 pb-3 pt-7">

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a09b91]">
            Admin Portal
          </p>

        </div>

        {/* ========================================= */}
        {/* NAVIGATION */}
        {/* ========================================= */}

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

                </Link>
              );
            })}

          </div>

          {/* ========================================= */}
          {/* DIVIDER */}
          {/* ========================================= */}

          <div className="my-5 h-px bg-[#eee9df]" />

          {/* ========================================= */}
          {/* MY PROFILE */}
          {/* ========================================= */}

          <Link
            href="/admin/profile"
            onClick={() => setSidebarOpen(false)}
            className={`
              flex items-center gap-3 rounded-2xl px-4 py-3
              text-sm font-medium transition
              ${
                isActive("/admin/profile")
                  ? "bg-[#173f35] text-white"
                  : "text-[#68736f] hover:bg-[#f3efe7] hover:text-[#173f35]"
              }
            `}
          >

            <UserRound size={19} />

            <span>My Profile</span>

          </Link>

        </nav>

        {/* ========================================= */}
        {/* SIDEBAR BOTTOM */}
        {/* ========================================= */}

        <div className="border-t border-[#eee9df] p-4">

          <button
            className="
              flex w-full items-center gap-3 rounded-2xl
              px-4 py-3 text-sm font-medium
              text-[#68736f] transition
              hover:bg-[#f3efe7]
              hover:text-[#c47a5a]
            "
          >

            <LogOut size={19} />

            <span>Logout</span>

          </button>

        </div>

      </aside>

      {/* ========================================= */}
      {/* MAIN AREA */}
      {/* ========================================= */}

      <div className="lg:pl-[270px]">

        {/* ========================================= */}
        {/* TOPBAR */}
        {/* ========================================= */}

        <header
          className="
            sticky top-0 z-30 flex h-[82px]
            items-center justify-between
            border-b border-[#ddd8ce]
            bg-[#fffdf8]/95
            px-5 backdrop-blur-md
            sm:px-7 lg:px-9
          "
        >

          {/* LEFT SIDE */}

          <div className="flex items-center gap-3">

            {/* MOBILE MENU */}

            <button
              onClick={() => setSidebarOpen(true)}
              className="
                rounded-xl p-2.5
                text-[#68736f]
                hover:bg-[#f3efe7]
                lg:hidden
              "
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            {/* MOBILE LOGO */}

            <div className="lg:hidden">

              <Link
                href="/"
                className="
                  text-lg font-semibold
                  tracking-tight text-[#173f35]
                "
              >
                Skillset
                <span className="text-[#c47a5a]">
                  Advisory
                </span>
              </Link>

            </div>

            {/* DESKTOP HEADER */}

            <div className="hidden lg:block">

              <p className="text-xs text-[#a09b91]">
                Admin Portal
              </p>

              <p className="text-sm font-semibold text-[#173f35]">
                Manage your business
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex items-center gap-3">

            {/* NOTIFICATION */}

            <button
              className="
                relative rounded-xl p-2.5
                text-[#68736f]
                transition
                hover:bg-[#f3efe7]
                hover:text-[#173f35]
              "
              aria-label="Notifications"
            >

              <Bell size={20} />

              <span
                className="
                  absolute right-2 top-2
                  h-2 w-2 rounded-full
                  bg-[#c47a5a]
                  ring-2 ring-[#fffdf8]
                "
              />

            </button>

            {/* PROFILE */}

            <div className="relative">

              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="
                  flex items-center gap-3
                  rounded-2xl p-1.5 pr-2
                  transition hover:bg-[#f3efe7]
                "
              >

                {/* AVATAR */}

                <div
                  className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-xl bg-[#173f35]
                    text-sm font-bold text-white
                  "
                >
                  A
                </div>

                {/* USER DETAILS */}

                <div className="hidden text-left sm:block">

                  <p className="text-xs font-semibold text-[#173f35]">
                    Admin
                  </p>

                  <p className="text-[10px] text-[#8a918d]">
                    Administrator
                  </p>

                </div>

                {/* ARROW */}

                <ChevronDown
                  size={15}
                  className={`
                    hidden text-[#8a918d]
                    transition sm:block
                    ${profileOpen ? "rotate-180" : ""}
                  `}
                />

              </button>

              {/* ========================================= */}
              {/* PROFILE DROPDOWN */}
              {/* ========================================= */}

              {profileOpen && (

                <div
                  className="
                    absolute right-0 top-14
                    w-52 rounded-2xl
                    border border-[#ddd8ce]
                    bg-[#fffdf8] p-2
                    shadow-xl shadow-[#173f35]/10
                  "
                >

                  {/* PROFILE */}

                  <Link
                    href="/admin/profile"
                    onClick={() => setProfileOpen(false)}
                    className="
                      flex items-center gap-3
                      rounded-xl px-3 py-2.5
                      text-sm text-[#68736f]
                      hover:bg-[#f3efe7]
                      hover:text-[#173f35]
                    "
                  >

                    <UserRound size={17} />

                    My Profile

                  </Link>

                  {/* LOGOUT */}

                  <button
                    className="
                      flex w-full items-center gap-3
                      rounded-xl px-3 py-2.5
                      text-sm text-[#68736f]
                      hover:bg-[#f3efe7]
                      hover:text-[#c47a5a]
                    "
                  >

                    <LogOut size={17} />

                    Logout

                  </button>

                </div>

              )}

            </div>

          </div>

        </header>

        {/* ========================================= */}
        {/* PAGE CONTENT */}
        {/* ========================================= */}

        <main
          className="
            min-h-[calc(100vh-82px)]
            p-5 sm:p-7 lg:p-9
          "
        >
          {children}
        </main>

      </div>

    </div>
  );
}