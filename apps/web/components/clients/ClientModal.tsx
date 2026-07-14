"use client";

import { useState } from "react";
import ClientForm from "./ClientForm";

interface ClientModalProps {
  onSuccess?: () => void;
}

export default function ClientModal({
  onSuccess,
}: ClientModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        + Add Client
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Add Client
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="text-2xl text-slate-500 hover:text-black"
              >
                ×
              </button>
            </div>

            <ClientForm
              onSuccess={() => {
                setOpen(false);
                onSuccess?.();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}