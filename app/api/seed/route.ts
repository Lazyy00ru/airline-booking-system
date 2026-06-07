import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("airline_booking");

    const flights = [
      // Week 1
      {
        flightNumber: "DF100",
        from: "Dairy Flat (NZNE)",
        to: "Sydney (YSSY)",
        departure: "2026-06-12T10:00:00",
        arrival: "2026-06-12T13:00:00",
        price: 1200,
        seatsAvailable: 6,
      },
      {
        flightNumber: "DF200",
        from: "Dairy Flat (NZNE)",
        to: "Rotorua (NZRO)",
        departure: "2026-06-08T07:00:00",
        arrival: "2026-06-08T08:00:00",
        price: 250,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF300",
        from: "Dairy Flat (NZNE)",
        to: "Great Barrier Island (NZGB)",
        departure: "2026-06-08T09:00:00",
        arrival: "2026-06-08T10:00:00",
        price: 300,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF400",
        from: "Dairy Flat (NZNE)",
        to: "Chatham Islands / Tuuta (NZCI)",
        departure: "2026-06-09T08:00:00",
        arrival: "2026-06-09T11:00:00",
        price: 700,
        seatsAvailable: 5,
      },
      {
        flightNumber: "DF500",
        from: "Dairy Flat (NZNE)",
        to: "Lake Tekapo (NZTL)",
        departure: "2026-06-09T09:00:00",
        arrival: "2026-06-09T11:30:00",
        price: 650,
        seatsAvailable: 5,
      },

      // Week 2
      {
        flightNumber: "DF101",
        from: "Dairy Flat (NZNE)",
        to: "Sydney (YSSY)",
        departure: "2026-06-19T10:00:00",
        arrival: "2026-06-19T13:00:00",
        price: 1200,
        seatsAvailable: 6,
      },
      {
        flightNumber: "DF201",
        from: "Dairy Flat (NZNE)",
        to: "Rotorua (NZRO)",
        departure: "2026-06-15T07:00:00",
        arrival: "2026-06-15T08:00:00",
        price: 250,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF301",
        from: "Dairy Flat (NZNE)",
        to: "Great Barrier Island (NZGB)",
        departure: "2026-06-15T09:00:00",
        arrival: "2026-06-15T10:00:00",
        price: 300,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF401",
        from: "Dairy Flat (NZNE)",
        to: "Chatham Islands / Tuuta (NZCI)",
        departure: "2026-06-16T08:00:00",
        arrival: "2026-06-16T11:00:00",
        price: 700,
        seatsAvailable: 5,
      },
      {
        flightNumber: "DF501",
        from: "Dairy Flat (NZNE)",
        to: "Lake Tekapo (NZTL)",
        departure: "2026-06-16T09:00:00",
        arrival: "2026-06-16T11:30:00",
        price: 650,
        seatsAvailable: 5,
      },

      // Week 3
      {
        flightNumber: "DF102",
        from: "Dairy Flat (NZNE)",
        to: "Sydney (YSSY)",
        departure: "2026-06-26T10:00:00",
        arrival: "2026-06-26T13:00:00",
        price: 1200,
        seatsAvailable: 6,
      },
      {
        flightNumber: "DF202",
        from: "Dairy Flat (NZNE)",
        to: "Rotorua (NZRO)",
        departure: "2026-06-22T07:00:00",
        arrival: "2026-06-22T08:00:00",
        price: 250,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF302",
        from: "Dairy Flat (NZNE)",
        to: "Great Barrier Island (NZGB)",
        departure: "2026-06-22T09:00:00",
        arrival: "2026-06-22T10:00:00",
        price: 300,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF402",
        from: "Dairy Flat (NZNE)",
        to: "Chatham Islands / Tuuta (NZCI)",
        departure: "2026-06-23T08:00:00",
        arrival: "2026-06-23T11:00:00",
        price: 700,
        seatsAvailable: 5,
      },
      {
        flightNumber: "DF502",
        from: "Dairy Flat (NZNE)",
        to: "Lake Tekapo (NZTL)",
        departure: "2026-06-23T09:00:00",
        arrival: "2026-06-23T11:30:00",
        price: 650,
        seatsAvailable: 5,
      },

      // Week 4
      {
        flightNumber: "DF103",
        from: "Dairy Flat (NZNE)",
        to: "Sydney (YSSY)",
        departure: "2026-07-03T10:00:00",
        arrival: "2026-07-03T13:00:00",
        price: 1200,
        seatsAvailable: 6,
      },
      {
        flightNumber: "DF203",
        from: "Dairy Flat (NZNE)",
        to: "Rotorua (NZRO)",
        departure: "2026-06-29T07:00:00",
        arrival: "2026-06-29T08:00:00",
        price: 250,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF303",
        from: "Dairy Flat (NZNE)",
        to: "Great Barrier Island (NZGB)",
        departure: "2026-06-29T09:00:00",
        arrival: "2026-06-29T10:00:00",
        price: 300,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF403",
        from: "Dairy Flat (NZNE)",
        to: "Chatham Islands / Tuuta (NZCI)",
        departure: "2026-06-30T08:00:00",
        arrival: "2026-06-30T11:00:00",
        price: 700,
        seatsAvailable: 5,
      },
      {
        flightNumber: "DF503",
        from: "Dairy Flat (NZNE)",
        to: "Lake Tekapo (NZTL)",
        departure: "2026-06-30T09:00:00",
        arrival: "2026-06-30T11:30:00",
        price: 650,
        seatsAvailable: 5,
      },
    ];

    await db.collection("flights").deleteMany({});
    await db.collection("flights").insertMany(flights);

    return NextResponse.json({
      message: "Flights inserted successfully",
      count: flights.length,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Seed failed" },
      { status: 500 }
    );
  }
}