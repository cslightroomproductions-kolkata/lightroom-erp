import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const bookings = await prisma.booking.count();

    const payments = await prisma.payment.aggregate({
      _sum: {
        amount: true,
      },
    });

    const clients = await prisma.client.count();

    return NextResponse.json({
      bookings,
      clients,
      revenue: payments._sum.amount ?? 0,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Dashboard API failed",
      },
      {
        status: 500,
      }
    );
  }
}