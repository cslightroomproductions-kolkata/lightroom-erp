"use client";

import { useState } from "react";
import CategoryForm from "./CategoryForm";

interface Props {
  onSuccess?: () => void;
}

export default function CategoryModal({
  onSuccess,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        + Add Category
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  New Service Category
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Create a new photography service category.
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="text-3xl font-light text-slate-400 hover:text-black"
              >
                ×
              </button>

            </div>

            <CategoryForm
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