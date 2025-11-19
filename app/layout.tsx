import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personal Web — Demo",
  description:
    "โครงสร้างตัวอย่างสำหรับงาน Personal Website (Next.js App Router)",
};

const nav = [
  { href: "/", label: "🏠 Home" },
  { href: "/about", label: "👤 About" },
  { href: "/course", label: "📚 Course" },
  { href: "/project", label: "💻 Project" },
  { href: "/contact", label: "📞 Contact" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen flex flex-col font-sans bg-gray-50">
        {/* Header */}
        <header className="site-header shadow-md sticky top-0 z-50 bg-white">
          <nav className="nav flex items-center justify-between px-8 py-4 max-w-6xl mx-auto">
            {/* โลโก้ / ชื่อเว็บ */}
            <Link
              className="brand text-2xl font-bold tracking-wide hover:opacity-80 transition"
              href="/"
            >
              🌟 Afnan
            </Link>

            {/* ลิงก์เมนู */}
            <div className="flex gap-6">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  className="nav-link text-lg font-medium hover:underline underline-offset-4 transition-all"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="site-content flex-grow max-w-5xl mx-auto px-6 py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="site-footer bg-white shadow-inner mt-10">
          <div className="text-center py-6 text-gray-600 text-sm">
            <p>
              © {new Date().getFullYear()} <strong>Afnan</strong> — Advanced Web
              Development ✨
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
