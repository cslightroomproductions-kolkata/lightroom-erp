"use client";

interface Props {
  bookingId: number;
}

export default function EditBookingModal({
  bookingId,
}: Props) {
  return (
    <button
      className="rounded-lg bg-yellow-100 px-3 py-2 text-sm font-medium text-yellow-700 hover:bg-yellow-200"
    >
      Edit
    </button>
  );
}