import { prisma } from "@/lib/prisma";

export async function GET() {
  const bookings = await prisma.booking.count();
  const payments = await prisma.payment.aggregate({
    _sum: {
      amount: true
    }
  });

  return Response.json({
    bookings,
    totalPayments: payments._sum.amount || 0,
    nodeEnv: process.env.NODE_ENV
  });
}