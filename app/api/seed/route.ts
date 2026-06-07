import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("airline_booking");

    const flights = [
      {
        flightNumber: "DF100",
        from: "Dairy Flat",
        to: "Sydney",
        departure: "2026-06-12T10:00:00",
        arrival: "2026-06-12T13:00:00",
        price: 1200,
        seatsAvailable: 6,
      },
      {
        flightNumber: "DF200",
        from: "Dairy Flat",
        to: "Rotorua",
        departure: "2026-06-08T07:00:00",
        arrival: "2026-06-08T08:00:00",
        price: 250,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF300",
        from: "Dairy Flat",
        to: "Great Barrier Island",
        departure: "2026-06-08T09:00:00",
        arrival: "2026-06-08T10:00:00",
        price: 300,
        seatsAvailable: 4,
      },
      {
        flightNumber: "DF400",
        from: "Dairy Flat",
        to: "Chatham Islands",
        departure: "2026-06-09T08:00:00",
        arrival: "2026-06-09T11:00:00",
        price: 700,
        seatsAvailable: 5,
      },
      {
        flightNumber: "DF500",
        from: "Dairy Flat",
        to: "Lake Tekapo",
        departure: "2026-06-09T09:00:00",
        arrival: "2026-06-09T11:30:00",
        price: 650,
        seatsAvailable: 5,
      },
    ];

    await db.collection("flights").insertMany(flights);

    return NextResponse.json({
      message: "Flights inserted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Seed failed" },
      { status: 500 }
    );
  }
}