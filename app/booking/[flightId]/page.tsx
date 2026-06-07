"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function BookingPage() {
  const params = useParams();
  const flightId = params.flightId as string;
  const router = useRouter();

  const [passengerName, setPassengerName] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleBooking(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        flightId,
        passengerName,
        passengerEmail,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      router.push(
        `/booking-success?ref=${data.booking.bookingReference}&name=${encodeURIComponent(
          data.booking.passengerName
        )}&flight=${data.booking.flightNumber}&from=${data.booking.from}&to=${
          data.booking.to
        }&price=${data.booking.price}&departure=${encodeURIComponent(
          data.booking.departure
        )}&arrival=${encodeURIComponent(data.booking.arrival)}`
      );
    } else {
      setMessage(data.message);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-gradient-to-r from-sky-950 to-sky-700 px-10 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-200">
            Secure Flight Booking
          </p>

          <h1 className="text-4xl font-bold">Complete Your Booking</h1>

          <p className="mt-3 max-w-2xl text-sky-100">
            Enter your passenger details below to confirm your seat with Dairy
            Flat Airlines.
          </p>
        </div>
      </section>

      <section className="px-10 py-12">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-sky-950">
              Passenger Details
            </h2>

            <form onSubmit={handleBooking} className="space-y-5">
              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Passenger Name
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                  placeholder="Enter passenger name"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Passenger Email
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                  placeholder="Enter passenger email"
                  type="email"
                  value={passengerEmail}
                  onChange={(e) => setPassengerEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button className="rounded-xl bg-sky-700 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-sky-800">
                  Confirm Booking
                </button>

                <Link
                  href="/"
                  className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Back to Flights
                </Link>
              </div>
            </form>

            {message && (
              <p className="mt-5 rounded-lg bg-red-100 p-3 font-semibold text-red-700">
                {message}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-950 p-8 text-white shadow-lg">
            <h3 className="text-xl font-bold">Booking Summary</h3>

            <div className="mt-5 space-y-4 text-sky-100">
              <p>
                <span className="font-semibold text-white">Airline:</span>{" "}
                Dairy Flat Airlines
              </p>

              <p>
                <span className="font-semibold text-white">Status:</span>{" "}
                Pending Confirmation
              </p>

              <p>
                <span className="font-semibold text-white">Flight ID:</span>{" "}
                {flightId}
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-sky-100">
              Please check your details carefully before confirming your booking.
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
                  <a href="#flights" className="hover:text-white">
                    Search Flights
                  </a>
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