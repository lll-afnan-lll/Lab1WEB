"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import ThemeToggle from "./ThemeToggle";

const nav = [
  { href: "/", label: " 🏠Home" },
  { href: "/about", label: " 👤About" },
  { href: "/course", label: " 📚Course" },
  { href: "/project", label: " 💻Project" },
  { href: "/blog", label: " ✍️Blog" },
  { href: "/contact", label: " 📞Contact" },
];

export default function Navbar() {
  const { data: session, status } = useSession();
  const loading = status === "loading";
  const role = (session?.user as any)?.role;

  return (
    <header className="site-header sticky top-0 z-50 bg-white/70 dark:bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <nav className="nav flex items-center justify-between px-8 py-4 max-w-6xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="gradient-text text-2xl font-bold tracking-wide hover:opacity-80 transition !no-underline"
        >
          🌟 Afnan
        </Link>

        {/* Menu + actions */}
        <div className="flex items-center gap-10">
          {/* Menu */}
          <div className="flex items-center gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link text-lg font-medium !no-underline transition-all dark:text-gray-200 hover:text-blue-500 hover:scale-105"
              >
                {item.label}
              </Link>
            ))}

            {/* Dashboard (login เท่านั้น) */}
            {session && (
              <Link
                href="/dashboard"
                className="nav-link text-lg font-medium !no-underline transition-all hover:text-blue-500"
              >
                📊 Dashboard
              </Link>
            )}

            {/* Admin (เฉพาะ admin) */}
            {session && role === "admin" && (
              <Link
                href="/admin"
                className="nav-link text-lg font-medium !no-underline transition-all hover:text-red-500"
              >
                🛠 Admin
              </Link>
            )}
          </div>

          {/* Divider */}
          <span className="text-gray-300 dark:text-gray-600 font-light text-2xl mx-2">
            |
          </span>

          {/* Theme + Auth */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            {loading ? (
              <span className="text-sm text-gray-400">Loading...</span>
            ) : session ? (
              <>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {session.user?.name} ({role})
                </span>
                <button
                  className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-800 transition text-sm"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-sm"
                onClick={() => signIn()}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
