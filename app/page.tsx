"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Flight = {
  _id: string;
  flightNumber: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  seatsAvailable: number;
};

export default function Home() {
  const [flights, setFlights] = useState<Flight[]>([]);

  useEffect(() => {
    fetch("/api/flights")
      .then((res) => res.json())
      .then((data) => setFlights(data));
  }, []);

  return (
    <main className="min-h-screen bg-slate-100">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-10 py-28 text-white">
        <div
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: "url('/airline-hero.png')",
            backgroundSize: "85%",
            backgroundPosition: "right center",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-sky-950 via-sky-900/85 to-sky-800/40" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-200">
            Premium Regional Airline
          </p>

          <h1 className="mb-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Fly from Dairy Flat Airport
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-sky-100">
            Book luxury point-to-point flights to Sydney, Rotorua, Great Barrier
            Island, Chatham Islands, and Lake Tekapo.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#flights"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-sky-900 shadow-lg transition hover:-translate-y-1 hover:bg-sky-100"
            >
              Search Flights
            </a>

            <Link
              href="/my-bookings"
              className="rounded-xl border border-white px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-white hover:text-sky-900"
            >
              My Bookings
            </Link>
          </div>
        </div>
      </section>

      {/* FLIGHTS SECTION */}
      <section id="flights" className="px-10 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-sky-950">
              Available Flights
            </h2>
            <p className="mt-2 text-slate-600">
              Select a scheduled flight and complete your booking.
            </p>
          </div>

          <div className="grid gap-6">
            {flights.map((flight) => (
              <div
                key={flight._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-sky-600">
                      Flight {flight.flightNumber}
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-sky-950">
                      {flight.from} → {flight.to}
                    </h3>

                    <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
                      <p>
                        <strong>Departure:</strong>{" "}
                        {new Date(flight.departure).toLocaleString()}
                      </p>

                      <p>
                        <strong>Arrival:</strong>{" "}
                        {new Date(flight.arrival).toLocaleString()}
                      </p>

                      <p>
                        <strong>Price:</strong> ${flight.price}
                      </p>

                      <p>
                        <strong>Seats Available:</strong>{" "}
                        {flight.seatsAvailable}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <span
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${
                        flight.seatsAvailable > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {flight.seatsAvailable > 0 ? "Available" : "Full"}
                    </span>

                    {flight.seatsAvailable > 0 ? (
                      <Link
                        href={`/booking/${flight._id}`}
                        className="rounded-xl bg-sky-700 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-sky-800"
                      >
                        Book Flight
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="cursor-not-allowed rounded-xl bg-slate-300 px-6 py-3 font-semibold text-slate-500"
                      >
                        Fully Booked
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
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