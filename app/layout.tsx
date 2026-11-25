
import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aurel Motor Company",
  description: "Welcome to Aurel Motor Company",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f5f5f0]">

        {/* Navbar */}
        <header className="w-full h-16 bg-[#061d17] px-6 md:px-12 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex flex-col no-underline">
            <h1 className="text-[#e8e5d9] text-2xl font-normal tracking-[0.28em] font-serif">
              AUREL
            </h1>

            <span className="text-[#a99b56] text-[8px] tracking-[0.2em] mt-1">
              MOTOR COMPANY
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-8 md:gap-14 md:mr-[12%]">

            <Link
              href="/"
              className="text-[#b6a45d] text-xs relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#a99b56]"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-[#d6d6ce] text-xs hover:text-[#b6a45d] transition"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-[#d6d6ce] text-xs hover:text-[#b6a45d] transition"
            >
              Contact
            </Link>

          </nav>
        </header>

        <main>
          {children}
        </main>

      </body>
    </html>
  );
}
