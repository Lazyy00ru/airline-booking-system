"use client";

import { useState } from "react";
import Link from "next/link";

type Booking = {
  bookingReference: string;
  passengerName: string;
  passengerEmail: string;
  flightNumber: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  status: string;
};

export default function MyBookingsPage() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [message, setMessage] = useState("");

  async function findBookings(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/bookings");
    const data = await res.json();

    const filtered = data.filter(
      (booking: Booking) =>
        booking.passengerEmail.toLowerCase() === email.toLowerCase()
    );

    setBookings(filtered);
    setMessage(filtered.length === 0 ? "No bookings found for this email." : "");
  }

  async function cancelBooking(reference: string) {
    const res = await fetch(`/api/bookings/${reference}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setBookings((current) =>
        current.map((booking) =>
          booking.bookingReference === reference
            ? { ...booking, status: "cancelled" }
            : booking
        )
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-gradient-to-r from-sky-950 to-sky-700 px-10 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-200">
            Manage Your Trip
          </p>

          <h1 className="text-4xl font-bold">My Bookings</h1>

          <p className="mt-3 max-w-2xl text-sky-100">
            Search your booking using your passenger email and manage your
            upcoming flights.
          </p>
        </div>
      </section>

      <section className="px-10 py-12 pb-20">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-bold text-sky-950">
              Find Your Booking
            </h2>

            <form onSubmit={findBookings} className="flex flex-col gap-4 md:flex-row">
              <input
                className="flex-1 rounded-xl border border-slate-300 p-4 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button className="rounded-xl bg-sky-700 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-sky-800">
                Find My Bookings
              </button>
            </form>

            {message && (
              <p className="mt-5 rounded-lg bg-red-100 p-3 font-semibold text-red-700">
                {message}
              </p>
            )}

            <div className="mt-8 space-y-5">
              {bookings.map((booking) => (
                <div
                  key={booking.bookingReference}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-sky-600">
                        Flight {booking.flightNumber}
                      </p>

                      <h3 className="mt-1 text-2xl font-bold text-sky-950">
                        {booking.from} → {booking.to}
                      </h3>

                      <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
                        <p>
                          <strong>Booking Reference:</strong>{" "}
                          {booking.bookingReference}
                        </p>

                        <p>
                          <strong>Passenger:</strong> {booking.passengerName}
                        </p>

                        <p>
                          <strong>Departure:</strong>{" "}
                          {new Date(booking.departure).toLocaleString()}
                        </p>

                        <p>
                          <strong>Arrival:</strong>{" "}
                          {new Date(booking.arrival).toLocaleString()}
                        </p>

                        <p>
                          <strong>Price:</strong> ${booking.price}
                        </p>

                        <p>
                          <strong>Status:</strong>{" "}
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              booking.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </p>
                      </div>
                    </div>

                    {booking.status !== "cancelled" && (
                      <button
                        onClick={() => cancelBooking(booking.bookingReference)}
                        className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-red-700"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/"
              className="mt-8 inline-block rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-sky-950 text-white">
        <div className="mx-auto max-w-5xl px-10 py-6">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <h3 className="text-xl font-bold">✈ Dairy Flat Airlines</h3>
              <p className="mt-3 text-sky-200">
                Providing premium regional flights across New Zealand and
                Australia.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Quick Links</h4>
              <ul className="mt-3 space-y-2 text-sky-200">
                <li>
                  <Link href="/" className="hover:text-white">
                    Search Flights
                  </Link>
                </li>
                <li>
                  <Link href="/my-bookings" className="hover:text-white">
                    My Bookings
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold">Contact</h4>
              <p className="mt-3 text-sky-200">Dairy Flat Airport</p>
              <p className="text-sky-200">
                Email: support@dairyflatairlines.co.nz
              </p>
              <p className="text-sky-200">Phone: +64 9 555 1234</p>
            </div>
          </div>

          <div className="mt-6 border-t border-sky-800 pt-4 text-center text-sm text-sky-300">
            © 2026 Dairy Flat Airlines. All Rights Reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}