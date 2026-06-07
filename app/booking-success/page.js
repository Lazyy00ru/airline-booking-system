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
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-4xl">
            ✓
          </div>

          <h1 className="text-4xl font-bold text-sky-900">
            Booking Confirmed
          </h1>

          <p className="mt-3 text-slate-600">
            Your flight has been successfully booked with Dairy Flat Airlines.
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-sky-900 p-6 text-white shadow-md">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-200">
            Flight Summary
          </p>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold">{flight}</h2>
              <p className="mt-1 text-sky-100">
                {from} → {to}
              </p>
            </div>

            <span className="inline-flex w-fit rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
              Confirmed
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-sky-100 bg-slate-50 p-6">
          <h2 className="mb-5 text-2xl font-bold text-sky-900">
            Flight Invoice
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Booking Reference</p>
              <p className="font-bold text-slate-900">{ref}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Passenger Name</p>
              <p className="font-bold text-slate-900">{name}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Departure</p>
              <p className="font-bold text-slate-900">
                {departure ? new Date(departure).toLocaleString() : "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Arrival</p>
              <p className="font-bold text-slate-900">
                {arrival ? new Date(arrival).toLocaleString() : "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Route</p>
              <p className="font-bold text-slate-900">
                {from} → {to}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Total Price</p>
              <p className="text-2xl font-bold text-sky-800">${price}</p>
            </div>
          </div>

          <p className="mt-6 rounded-xl bg-white p-4 text-sm text-slate-600">
            Please save your booking reference for future enquiries or
            cancellation.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href="/"
            className="flex-1 rounded-xl bg-sky-700 px-6 py-3 text-center font-semibold text-white shadow hover:bg-sky-800"
          >
            Back to Home
          </a>

          <a
            href="/my-bookings"
            className="flex-1 rounded-xl bg-green-600 px-6 py-3 text-center font-semibold text-white shadow hover:bg-green-700"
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