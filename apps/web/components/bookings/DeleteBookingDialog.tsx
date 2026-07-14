"use client";

interface Props {
  open: boolean;
  bookingId: number;
  clientName: string;
  onClose: () => void;
}

export default function DeleteBookingDialog({
  open,
  bookingId,
  clientName,
  onClose,
}: Props) {
  if (!open) return null;

  async function deleteBooking() {
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("Failed to delete booking.");
      return;
    }

    window.location.reload();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <h2 className="text-2xl font-bold">
          Delete Booking
        </h2>

        <p className="mt-4 text-slate-600">
          Are you sure you want to delete
          <strong> {clientName}</strong>?
        </p>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-lg border px-5 py-2"
          >
            Cancel
          </button>

          <button
            onClick={deleteBooking}
            className="rounded-lg bg-red-600 px-5 py-2 text-white"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
}