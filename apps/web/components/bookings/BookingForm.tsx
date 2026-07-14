"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Client {
  id: number;
  name: string;
  phone: string;
}

export default function BookingForm() {
  const router = useRouter();

  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    clientId: "",
    eventType: "Wedding",
    customEventType: "",
    eventDate: "",
    venue: "",
    packageName: "",
    totalAmount: "",
    advancePaid: "",
    status: "PENDING",
  });

  useEffect(() => {
    async function loadClients() {
      const res = await fetch("/api/clients");
      const data = await res.json();
      setClients(data);
    }

    loadClients();
  }, []);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  const dueAmount =
    Number(form.totalAmount || 0) -
    Number(form.advancePaid || 0);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/bookings", {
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
        dueAmount,
      }),
    });

    setLoading(false);

    if (!res.ok) {
      alert("Failed to save booking.");
      return;
    }

    alert("Booking created successfully.");

    router.refresh();

    window.location.reload();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-4"
    >
      {/* Client */}

      <select
        required
        name="clientId"
        value={form.clientId}
        onChange={handleChange}
        className="rounded-lg border p-3"
      >
        <option value="">Select Client</option>

        {clients.map((client) => (
          <option
            key={client.id}
            value={client.id}
          >
            {client.name} ({client.phone})
          </option>
        ))}
      </select>

      {/* Event Type */}

      <select
        name="eventType"
        value={form.eventType}
        onChange={handleChange}
        className="rounded-lg border p-3"
      >
        <option value="Wedding">Wedding</option>
        <option value="Reception">Reception</option>
        <option value="Pre Wedding">Pre Wedding</option>
        <option value="Birthday">Birthday</option>
        <option value="Rice Ceremony">Rice Ceremony</option>
        <option value="Maternity">Maternity</option>
        <option value="Corporate">Corporate</option>
        <option value="Other">
          Other (Please Specify)
        </option>
      </select>

      {form.eventType === "Other" && (
        <input
          type="text"
          name="customEventType"
          placeholder="Please specify event type"
          value={form.customEventType}
          onChange={handleChange}
          className="col-span-2 rounded-lg border p-3"
        />
      )}

      {/* Event Date */}

      <input
        required
        type="date"
        name="eventDate"
        value={form.eventDate}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Venue */}

      <input
        required
        name="venue"
        placeholder="Venue"
        value={form.venue}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Package */}

      <input
        required
        name="packageName"
        placeholder="Package"
        value={form.packageName}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Total */}

      <input
        required
        type="number"
        name="totalAmount"
        placeholder="Total Amount"
        value={form.totalAmount}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Advance */}

      <input
        required
        type="number"
        name="advancePaid"
        placeholder="Advance Paid"
        value={form.advancePaid}
        onChange={handleChange}
        className="rounded-lg border p-3"
      />

      {/* Due */}

      <input
        readOnly
        value={dueAmount}
        className="rounded-lg border bg-slate-100 p-3"
      />

      {/* Status */}

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="rounded-lg border p-3"
      >
        <option value="PENDING">
          Pending
        </option>

        <option value="CONFIRMED">
          Confirmed
        </option>

        <option value="COMPLETED">
          Completed
        </option>

        <option value="CANCELLED">
          Cancelled
        </option>
      </select>

      <button
        type="submit"
        disabled={loading}
        className="col-span-2 rounded-xl bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading
          ? "Saving..."
          : "Save Booking"}
      </button>
    </form>
  );
}