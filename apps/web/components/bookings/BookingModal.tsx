"use client";

import { useState } from "react";
import BookingForm from "./BookingForm";

export default function BookingModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        + Add Booking
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-3xl rounded-2xl bg-white p-8 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                New Booking
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="text-3xl"
              >
                ×
              </button>
            </div>

            <BookingForm />
          </div>
        </div>
      )}
    </>
  );
}