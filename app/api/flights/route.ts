import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("airline_booking");

    const flights = await db.collection("flights").find({}).toArray();

    return NextResponse.json(flights);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to fetch flights" },
      { status: 500 }
    );
  }
}