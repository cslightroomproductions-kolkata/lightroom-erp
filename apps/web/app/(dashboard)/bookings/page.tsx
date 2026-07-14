import { prisma } from "@/lib/prisma";
import BookingTable from "@/components/bookings/BookingTable";
import BookingModal from "@/components/bookings/BookingModal";

export default async function BookingsPage() {
  const bookings = await prisma.booking.findMany({
    include: {
      client: true,
    },
    orderBy: {
      eventDate: "desc",
    },
  });

  const totalRevenue = bookings.reduce(
    (sum, booking) => sum + booking.totalAmount,
    0
  );

  const upcoming = bookings.filter(
    (booking) => booking.status === "CONFIRMED"
  ).length;

  const completed = bookings.filter(
    (booking) => booking.status === "COMPLETED"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Bookings
          </h1>

          <p className="text-slate-500">
            Manage all event bookings
          </p>
        </div>

        <BookingModal />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Bookings
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {bookings.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Upcoming
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {upcoming}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Completed
          </p>

          <h2 className="mt-2 text-3xl font-bold text-purple-600">
            {completed}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Revenue
          </p>

          <h2 className="mt-2 text-3xl font-bold text-orange-600">
            ₹{totalRevenue.toLocaleString()}
          </h2>
        </div>
      </div>

      <BookingTable bookings={bookings} />
    </div>
  );
}