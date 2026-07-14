import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const bookings = await prisma.booking.findMany({
    include: {
      client: true,
    },
    orderBy: {
      eventDate: "desc",
    },
  });

  return NextResponse.json(bookings);
}

export async function POST(request: Request) {
  const body = await request.json();

  const booking = await prisma.booking.create({
    data: {
      clientId: Number(body.clientId),

      eventType: body.eventType,
      eventDate: new Date(body.eventDate),

      venue: body.venue,
      packageName: body.packageName,

      totalAmount: Number(body.totalAmount),
      advancePaid: Number(body.advancePaid),

      dueAmount:
        Number(body.totalAmount) -
        Number(body.advancePaid),

      status: body.status,
    },
  });

  return NextResponse.json(booking);
}