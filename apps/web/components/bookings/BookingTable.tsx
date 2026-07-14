"use client";

import Link from "next/link";
import BookingStatusBadge from "./BookingStatusBadge";

interface Booking {
  id: number;
  eventType: string;
  eventDate: Date;
  packageName: string;
  totalAmount: number;
  advancePaid: number;
  dueAmount: number;
  status: string;

  client: {
    name: string;
    phone: string;
  };
}

interface Props {
  bookings: Booking[];
}

export default function BookingTable({
  bookings,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Client
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Event
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Date
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Package
              </th>

              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                Amount
              </th>

              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                Due
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-12 text-center text-slate-500"
                >
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-800">
                      {booking.client.name}
                    </div>

                    <div className="text-sm text-slate-500">
                      {booking.client.phone}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {booking.eventType}
                  </td>

                  <td className="px-6 py-4">
                    {new Date(
                      booking.eventDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4">
                    {booking.packageName}
                  </td>

                  <td className="px-6 py-4 text-right font-semibold text-green-700">
                    ₹
                    {booking.totalAmount.toLocaleString()}
                  </td>

                  <td className="px-6 py-4 text-right font-semibold text-red-600">
                    ₹
                    {booking.dueAmount.toLocaleString()}
                  </td>

                  <td className="px-6 py-4 text-center">
                    <BookingStatusBadge
                      status={booking.status}
                    />
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">

                      <Link
                        href={`/bookings/${booking.id}`}
                        className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200"
                      >
                        View
                      </Link>

                      <button
                        className="rounded-lg bg-yellow-100 px-3 py-2 text-sm font-medium text-yellow-700 transition hover:bg-yellow-200"
                      >
                        Edit
                      </button>

                      <button
                        className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200"
                      >
                        Delete
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}