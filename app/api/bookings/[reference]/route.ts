import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ reference: string }> }
) {
  try {
    const { reference } = await context.params;

    const client = await clientPromise;
    const db = client.db("airline_booking");

    const booking = await db.collection("bookings").findOne({
      bookingReference: reference,
    });

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.status === "cancelled") {
      return NextResponse.json(
        { message: "Booking is already cancelled" },
        { status: 400 }
      );
    }

    await db.collection("bookings").updateOne(
      { bookingReference: reference },
      { $set: { status: "cancelled" } }
    );

    await db.collection("flights").updateOne(
      { _id: new ObjectId(booking.flightId) },
      { $inc: { seatsAvailable: 1 } }
    );

    return NextResponse.json({
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to cancel booking" },
      { status: 500 }
    );
  }
}