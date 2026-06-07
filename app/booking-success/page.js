"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function BookingSuccessContent() {
  const searchParams = useSearchParams();

  const ref = searchParams.get("ref");
  const name = searchParams.get("name");
  const flight = searchParams.get("flight");
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const price = searchParams.get("price");
  const departure = searchParams.get("departure");
  const arrival = searchParams.get("arrival");

  return (
    <main className="min-h-screen bg-slate-100 p-10 flex justify-center items-center">
      <div className="max-w-2xl w-full rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-green-600">
          Booking Confirmed
        </h1>

        <p className="mb-6 text-gray-600">
          Thank you for choosing Dairy Flat Airlines.
        </p>

        <div className="rounded-xl border bg-slate-50 p-6">
          <h2 className="mb-4 text-xl font-bold text-sky-900">
            Flight Invoice
          </h2>

          <div className="space-y-2">
            <p><strong>Booking Reference:</strong> {ref}</p>
            <p><strong>Passenger Name:</strong> {name}</p>
            <p><strong>Flight Number:</strong> {flight}</p>
            <p><strong>Route:</strong> {from} → {to}</p>

            <p><strong>Departure:</strong> {departure ? new Date(departure).toLocaleString() : "-"}</p>
            <p><strong>Arrival:</strong> {arrival ? new Date(arrival).toLocaleString() : "-"}</p>

            <p><strong>Price:</strong> ${price}</p>
            <p><strong>Status:</strong> Confirmed</p>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <a
            href="/"
            className="rounded-lg bg-sky-700 px-6 py-3 text-white hover:bg-sky-800"
          >
            Back to Home
          </a>

          <a
            href="/my-bookings"
            className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
          >
            View My Bookings
          </a>
        </div>
      </div>
    </main>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <BookingSuccessContent />
    </Suspense>
  );
}