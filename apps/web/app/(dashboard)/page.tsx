import { prisma } from "@/lib/prisma";
import BookingModal from "@/components/bookings/BookingModal";
import BookingsPageContent from "@/components/bookings/BookingsPageContent";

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

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "PENDING"
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "CONFIRMED"
  ).length;

  const completedBookings = bookings.filter(
    (booking) => booking.status === "COMPLETED"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "CANCELLED"
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Booking Management
          </h1>

          <p className="mt-1 text-slate-500">
            Manage all photography bookings
          </p>
        </div>

        <BookingModal />
      </div>

      {/* Statistics */}

      <div className="grid gap-5 md:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Bookings
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {totalBookings}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Revenue
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            ₹{totalRevenue.toLocaleString()}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Pending
          </p>

          <h2 className="mt-2 text-3xl font-bold text-orange-600">
            {pendingBookings}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Confirmed
          </p>

          <h2 className="mt-2 text-3xl font-bold text-cyan-600">
            {confirmedBookings}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Completed
          </p>

          <h2 className="mt-2 text-3xl font-bold text-purple-600">
            {completedBookings}
          </h2>
        </div>
      </div>

      {/* Optional Summary */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <span className="font-semibold">
              Pending:
            </span>{" "}
            {pendingBookings}
          </div>

          <div>
            <span className="font-semibold">
              Confirmed:
            </span>{" "}
            {confirmedBookings}
          </div>

          <div>
            <span className="font-semibold">
              Completed:
            </span>{" "}
            {completedBookings}
          </div>

          <div>
            <span className="font-semibold">
              Cancelled:
            </span>{" "}
            {cancelledBookings}
          </div>
        </div>
      </div>

      {/* Search + Filters + Table */}

      <BookingsPageContent bookings={bookings} />
    </div>
  );
}