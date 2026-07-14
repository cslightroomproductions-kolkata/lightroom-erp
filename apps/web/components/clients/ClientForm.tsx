"use client";

import { useState } from "react";

interface ClientFormProps {
  onSuccess?: () => void;
}

export default function ClientForm({
  onSuccess,
}: ClientFormProps) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    eventType: "",
    customEventType: "",
    notes: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/clients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        eventType:
          form.eventType === "Other"
            ? form.customEventType
            : form.eventType,
      }),
    });

    setLoading(false);

    if (!res.ok) {
      alert("Failed to save client.");
      return;
    }

    alert("Client added successfully!");

    onSuccess?.();

    window.location.reload();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-4"
    >
      {/* Name */}

      <input
        required
        name="name"
        placeholder="Client Name"
        value={form.name}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Phone */}

      <input
        required
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Email */}

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Event Type */}

      <select
        name="eventType"
        value={form.eventType}
        onChange={handleChange}
        className="rounded-lg border p-3"
      >
        <option value="">
          Select Event Type
        </option>

        <option value="Wedding">
          Wedding
        </option>

        <option value="Reception">
          Reception
        </option>

        <option value="Pre Wedding">
          Pre Wedding
        </option>

        <option value="Birthday">
          Birthday
        </option>

        <option value="Rice Ceremony">
          Rice Ceremony
        </option>

        <option value="Maternity">
          Maternity
        </option>

        <option value="Corporate">
          Corporate
        </option>

        <option value="Other">
          Other (Please Specify)
        </option>
      </select>

      {/* Custom Event */}

      {form.eventType === "Other" && (
        <input
          name="customEventType"
          placeholder="Please specify event type"
          value={form.customEventType}
          onChange={handleChange}
          className="col-span-2 rounded-lg border p-3"
        />
      )}

      {/* Address */}

      <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        className="col-span-2 rounded-lg border p-3"
      />

      {/* City */}

      <input
        name="city"
        placeholder="City"
        value={form.city}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* State */}

      <input
        name="state"
        placeholder="State"
        value={form.state}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Pincode */}

      <input
        name="pincode"
        placeholder="Pincode"
        value={form.pincode}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Notes */}

      <textarea
        rows={4}
        name="notes"
        placeholder="Notes"
        value={form.notes}
        onChange={handleChange}
        className="col-span-2 rounded-lg border p-3"
      />

      <button
        type="submit"
        disabled={loading}
        className="col-span-2 rounded-xl bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
      >
        {loading
          ? "Saving..."
          : "Save Client"}
      </button>
    </form>
  );
}