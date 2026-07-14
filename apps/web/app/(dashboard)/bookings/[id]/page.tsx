import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function BookingDetails({
  params,
}: Props) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      client: true,
      payments: true,
      assignments: {
        include: {
          photographer: true,
        },
      },
    },
  });

  if (!booking) {
    notFound();
  }

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Booking #{booking.id}
        </h1>

        <p className="text-slate-500">
          Booking Details
        </p>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Client */}

        <div className="rounded-2xl border bg-white p-6">

          <h2 className="mb-4 text-xl font-semibold">
            Client
          </h2>

          <p>
            <strong>Name:</strong>{" "}
            {booking.client.name}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {booking.client.phone}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {booking.client.email ?? "-"}
          </p>

        </div>

        {/* Booking */}

        <div className="rounded-2xl border bg-white p-6">

          <h2 className="mb-4 text-xl font-semibold">
            Booking
          </h2>

          <p>
            <strong>Event:</strong>{" "}
            {booking.eventType}
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {booking.eventDate.toLocaleDateString()}
          </p>

          <p>
            <strong>Venue:</strong>{" "}
            {booking.venue}
          </p>

          <p>
            <strong>Package:</strong>{" "}
            {booking.packageName}
          </p>

        </div>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Payment */}

        <div className="rounded-2xl border bg-white p-6">

          <h2 className="mb-4 text-xl font-semibold">
            Payment
          </h2>

          <p>
            Total : ₹{booking.totalAmount}
          </p>

          <p>
            Advance : ₹{booking.advancePaid}
          </p>

          <p>
            Due : ₹{booking.dueAmount}
          </p>

        </div>

        {/* Team */}

        <div className="rounded-2xl border bg-white p-6">

          <h2 className="mb-4 text-xl font-semibold">
            Assigned Team
          </h2>

          {booking.assignments.length === 0 ? (
            <p>No photographer assigned.</p>
          ) : (
            booking.assignments.map((item) => (
              <div key={item.id}>
                {item.photographer.name}
              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}