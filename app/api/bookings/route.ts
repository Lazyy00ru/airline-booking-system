import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("airline_booking");

    const bookings = await db.collection("bookings").find({}).toArray();

    return NextResponse.json(bookings);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const client = await clientPromise;
    const db = client.db("airline_booking");

    const { flightId, passengerName, passengerEmail } = await request.json();

    const flight = await db.collection("flights").findOne({
      _id: new ObjectId(flightId),
    });

    if (!flight) {
      return NextResponse.json(
        { message: "Flight not found" },
        { status: 404 }
      );
    }

    if (flight.seatsAvailable <= 0) {
      return NextResponse.json(
        { message: "This flight is fully booked" },
        { status: 400 }
      );
    }

    const bookingReference = "BK" + Date.now();

    const booking = {
      bookingReference,
      flightId,
      passengerName,
      passengerEmail,
      flightNumber: flight.flightNumber,
      from: flight.from,
      to: flight.to,
      departure: flight.departure,
      arrival: flight.arrival,
      price: flight.price,
      status: "confirmed",
      createdAt: new Date(),
    };

    await db.collection("bookings").insertOne(booking);

    await db.collection("flights").updateOne(
      { _id: new ObjectId(flightId) },
      { $inc: { seatsAvailable: -1 } }
    );

    return NextResponse.json(
      {
        message: "Booking created successfully",
        booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to create booking" },
      { status: 500 }
    );
  }
}