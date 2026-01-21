import "./globals.css";
import type { Metadata } from "next";
import Providers from "./providers";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Personal Web — Demo",
  description: "โครงสร้างตัวอย่างสำหรับงาน Personal Website (Next.js App Router)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen flex flex-col font-sans transition-colors duration-300">
        <Providers>
          {/* Background glow */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] animate-pulse"></div>
            <div
              className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-500/10 blur-[100px]"
              style={{ animationDuration: "8s" }}
            ></div>
          </div>

          {/* ✅ Navbar (มี Login / Logout) */}
          <Navbar />

          {/* Main */}
          <main className="site-content flex-grow max-w-5xl mx-auto px-6 py-10 w-full">
            {children}
          </main>

          {/* Footer */}
          <footer className="site-footer bg-white dark:bg-gray-900 shadow-inner mt-10 border-t border-gray-200 dark:border-gray-800">
            <div className="text-center py-6 text-gray-600 dark:text-gray-400 text-sm">
              <p>
                © {new Date().getFullYear()} <strong>Afnan</strong> — Advanced Web
                Development ✨
              </p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
