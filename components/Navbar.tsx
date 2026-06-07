"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isMyBookings = pathname === "/my-bookings";

  const base =
    "rounded-full px-6 py-2.5 font-semibold transition-all duration-500 ease-in-out hover:-translate-y-1 hover:shadow-lg";

  const active =
    "bg-sky-600 text-white shadow-lg shadow-sky-500/25 hover:bg-sky-700";

  const inactive =
    "text-sky-100 hover:bg-white/15 hover:text-white";

  return (
    <nav className="sticky top-0 z-50 bg-sky-950/95 shadow-lg backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4">
        <Link href="/" className="group flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-600 text-white shadow-md transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110">
            <span className="text-xl">✈</span>
          </div>

          <span className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-sky-300">
            Dairy Flat Airlines
          </span>
        </Link>

        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 shadow-lg backdrop-blur">
          <Link href="/" className={`${base} ${isHome ? active : inactive}`}>
            Home
          </Link>

          <Link
            href="/my-bookings"
            className={`${base} ${isMyBookings ? active : inactive}`}
          >
            My Bookings
          </Link>
        </div>
      </div>
    </nav>
  );
}